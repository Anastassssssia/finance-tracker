import { 
    LuLayoutDashboard,
    LuHandCoins,
    LuWalletMinimal,
    LuLogOut,
} from 'react-icons/lu';

export const SIDE_MENU_DATA = [
    {
        id: '01',
        label: 'Головна',
        icon: LuLayoutDashboard,
        path: '/dashboard',
    },
    {
        id: '02',
        label: 'Доходи',
        icon: LuWalletMinimal,
        path: '/income',
    },
    {
        id: '03',
        label: 'Витрати',
        icon: LuHandCoins,
        path: '/expense',
    },
    {
        id: '06',
        label: 'Вийти',
        icon: LuLogOut,
        path: '/login',
    },
];