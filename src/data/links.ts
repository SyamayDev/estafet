// Satu-satunya tempat URL eksternal resmi. Dicek 3 Desember 2026.
export const links = {
  win11Specs:        'https://www.microsoft.com/windows/windows-11-specifications',
  win11Requirements: 'https://learn.microsoft.com/windows/whats-new/windows-11-requirements',
  intelCpuList:      'https://learn.microsoft.com/windows-hardware/design/minimum/supported/windows-11-supported-intel-processors',
  amdCpuList:        'https://learn.microsoft.com/en-us/windows-hardware/design/minimum/supported/windows-11-supported-amd-processors',
  pcHealthCheck:     'https://aka.ms/GetPCHealthCheckApp',
  win11Download:     'https://www.microsoft.com/software-download/windows11',
  esuSupport:        'https://support.microsoft.com/en-us/windows/windows-10-consumer-extended-security-updates-esu-program-33e17de9-36b3-43bb-874d-6c53d2e4bf42',
  msDevices:         'https://account.microsoft.com/devices',
  mintDownload:      'https://linuxmint.com/download.php',
  zorinDownload:     'https://zorin.com/os/download/',
  zorinLite:         'https://help.zorin.com/docs/getting-started/getting-zorin-os-lite/',
  zorinRequirements: 'https://help.zorin.com/docs/getting-started/system-requirements',
  ubuntuDownload:    'https://ubuntu.com/download/desktop',
  balenaEtcher:      'https://etcher.balena.io',
  rufus:             'https://rufus.ie',
  endOf10:           'https://endof10.org',
} as const;

export type LinkKey = keyof typeof links;
