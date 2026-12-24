export interface SubdomainSite {
  id: string;
  index: string;
  name: string;
  host: string;
  url: string;
  description: string;
}

export const SUBDOMAIN_SITES: SubdomainSite[] = [
  {
    id: 'minemansion',
    index: '01',
    name: 'MineMansion',
    host: 'minemansion.linceo.club',
    url: 'https://minemansion.linceo.club/',
    description: 'Architectural mansion worlds and creative builds.',
  },
  {
    id: 'tnt',
    index: '02',
    name: 'TNT',
    host: 'tnt.linceo.club',
    url: 'https://tnt.linceo.club/',
    description: 'Explosive arena minigames and survival rounds.',
  },
  {
    id: 'minecmd',
    index: '03',
    name: 'MineCmd',
    host: 'minecmd.linceo.club',
    url: 'https://minecmd.linceo.club/',
    description: 'Command builders and datapack utilities.',
  },
  {
    id: '99nights',
    index: '04',
    name: '99 Nights',
    host: '99nights.linceo.club',
    url: 'https://99nights.linceo.club/',
    description: 'Ninety-nine night forest survival realm.',
  },
  {
    id: 'today',
    index: '05',
    name: 'Today',
    host: 'today.linceo.club',
    url: 'https://today.linceo.club',
    description: 'Daily log, notes, and current highlights.',
  },
  {
    id: 'redstone',
    index: '06',
    name: 'Redstone',
    host: 'redstone.linceo.club',
    url: 'https://redstone.linceo.club/',
    description: 'Redstone circuits, logic contraptions, and builds.',
  },
  {
    id: 'destructo',
    index: '07',
    name: 'Destructo',
    host: 'destructo.linceo.club',
    url: 'https://destructo.linceo.club/',
    description: 'Destruction experiments and demolition sandboxes.',
  },
  {
    id: 'cannoncraft',
    index: '08',
    name: 'CannonCraft',
    host: 'cannoncraft.linceo.club',
    url: 'https://cannoncraft.linceo.club/',
    description: 'TNT cannons, launcher designs, and ballistic tests.',
  },
];
