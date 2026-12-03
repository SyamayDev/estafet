import type { ComponentType, ReactNode } from 'react';
import { MockWindow } from '../../../components/ui/MockWindow';
import { Term } from '../../../components/ui/Term';
import type { Answers } from '../../../lib/answers';
import type { AutoDetect } from '../../../lib/detect';
import type { HelpContent } from '../WizardShell';
import { HelpSteps, Kbd, msinfoRows, needsWindowsQuestion, type StepProps } from './shared';
import { StepCpu } from './StepCpu';
import { StepFirmware } from './StepFirmware';
import { StepNeeds } from './StepNeeds';
import { StepRam } from './StepRam';
import { StepStart } from './StepStart';
import { StepStorage } from './StepStorage';
import { StepSystemType } from './StepSystemType';
import { StepTpm } from './StepTpm';

export type StepDef = {
  key: string;
  title: ReactNode;
  help?: HelpContent;
  Body: ComponentType<StepProps>;
  valid: (a: Answers, d: AutoDetect | null) => boolean;
};

const winR = (
  <>
    tekan <Kbd>Windows</Kbd> + <Kbd>R</Kbd>
  </>
);

export const steps: StepDef[] = [
  {
    key: 'mulai',
    title: 'Kita mulai dari laptop yang mana?',
    Body: StepStart,
    valid: (a, d) => a.forThisDevice !== null && (!needsWindowsQuestion(a, d) || a.windowsVersion !== null),
    help: {
      title: 'Kenapa ditanya?',
      windowsNote: false,
      body: (
        <>
          <p>
            Browser hanya bisa membaca sebagian kecil info laptop. Kalau kamu mengisi untuk laptop lain, info yang terbaca
            di sini tidak berlaku untuk laptop itu.
          </p>
          <p>
            Untuk melihat versi Windows: {winR}, ketik <code>winver</code>, lalu <Kbd>Enter</Kbd>.
          </p>
        </>
      ),
    },
  },
  {
    key: 'prosesor',
    title: 'Prosesornya apa?',
    Body: StepCpu,
    valid: (a) => a.cpuUnknown || a.cpuText.trim().length > 0,
    help: {
      body: (
        <>
          <HelpSteps
            steps={[
              <>Tekan tombol <Kbd>Windows</Kbd> + <Kbd>R</Kbd>.</>,
              <>Ketik <code>msinfo32</code>, lalu <Kbd>Enter</Kbd>.</>,
              <>Lihat baris "Processor" (Prosesor). Salin teksnya ke sini.</>,
            ]}
          />
          <MockWindow title="System Information" rows={msinfoRows(['Processor'])} />
        </>
      ),
    },
  },
  {
    key: 'ram',
    title: 'Berapa RAM-nya?',
    Body: StepRam,
    valid: (a) => a.ramGB !== null,
    help: {
      body: (
        <>
          <p>
            Lihat baris <code>Installed Physical Memory (RAM)</code> di <code>msinfo32</code>, atau buka{' '}
            <span className="font-mono text-[14px]">Settings › System › About › Installed RAM</span>.
          </p>
          <MockWindow title="System Information" rows={msinfoRows(['Installed Physical Memory (RAM)'])} />
        </>
      ),
    },
  },
  {
    key: 'penyimpanan',
    title: 'Seberapa besar penyimpanannya, dan jenisnya apa?',
    Body: StepStorage,
    valid: (a) => a.storageGB !== null && a.storageType !== null,
    help: {
      body: (
        <>
          <p>
            Tekan <Kbd>Ctrl</Kbd> + <Kbd>Shift</Kbd> + <Kbd>Esc</Kbd> untuk membuka Task Manager → tab Performance
            (Kinerja) → Disk 0. Kapasitas dan jenisnya (SSD/HDD) tertulis di sana.
          </p>
          <p>
            Kalau tertulis sekitar 58–60 GB, pilih 64 GB. Kapasitas yang tampil memang sedikit lebih kecil dari label
            kemasan.
          </p>
          <MockWindow
            title="Task Manager — Performance"
            rows={[
              { k: 'Disk 0 (C:)', v: 'SSD', highlight: true },
              { k: 'Capacity', v: '238 GB', highlight: true },
              { k: 'Formatted', v: '237 GB' },
            ]}
          />
        </>
      ),
    },
  },
  {
    key: 'tpm',
    title: (
      <>
        Apakah ada <Term id="tpm">TPM</Term> 2.0?
      </>
    ),
    Body: StepTpm,
    valid: (a) => a.tpm !== null,
    help: {
      body: (
        <>
          <p>
            Tekan <Kbd>Windows</Kbd> + <Kbd>R</Kbd>, ketik <code>tpm.msc</code>, lalu <Kbd>Enter</Kbd>. Lihat
            "Specification Version" di bagian TPM Manufacturer Information.
          </p>
          <MockWindow
            title="Trusted Platform Module (TPM) Management"
            layout="lines"
            rows={[
              { k: 'Status', v: 'The TPM is ready for use.' },
              { k: 'TPM Manufacturer Information', v: '' },
              { k: 'Specification Version', v: '2.0', highlight: true },
            ]}
          />
        </>
      ),
    },
  },
  {
    key: 'firmware',
    title: (
      <>
        Mode firmware dan <Term id="secure-boot">Secure Boot</Term>
      </>
    ),
    Body: StepFirmware,
    valid: (a) => a.biosMode !== null && a.secureBoot !== null,
    help: {
      body: (
        <>
          <p>
            Buka <code>msinfo32</code> seperti di langkah prosesor ({winR}, ketik <code>msinfo32</code>). Lihat dua baris:{' '}
            <code>BIOS Mode</code> dan <code>Secure Boot State</code>.
          </p>
          <MockWindow title="System Information" rows={msinfoRows(['BIOS Mode', 'Secure Boot State'])} />
        </>
      ),
    },
  },
  {
    key: 'tipe-sistem',
    title: 'Tipe sistemnya apa?',
    Body: StepSystemType,
    valid: (a) => a.systemType !== null,
    help: {
      body: (
        <>
          <p>
            Buka <span className="font-mono text-[14px]">Settings › System › About › System type</span>.
          </p>
          <MockWindow
            title="Settings — About"
            rows={[
              { k: 'Processor', v: 'Intel(R) Core(TM) i5-7200U CPU @ 2.50GHz' },
              { k: 'Installed RAM', v: '4.00 GB' },
              { k: 'System type', v: '64-bit operating system, x64-based processor', highlight: true },
            ]}
          />
        </>
      ),
    },
  },
  {
    key: 'kebutuhan',
    title: 'Laptop ini dipakai untuk apa?',
    Body: StepNeeds,
    valid: () => true,
    help: {
      title: 'Kenapa ditanya?',
      windowsNote: false,
      body: (
        <p>
          Jawaban ini tidak mengubah apakah laptopmu lolos syarat Windows 11. Estafet memakainya untuk mengurutkan jalur
          dan memilih <Term id="distro">distro</Term> yang cocok.
        </p>
      ),
    },
  },
];
