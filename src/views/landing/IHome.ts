import { ReactElement } from 'react'
import { CiShoppingTag, CiPen, CiBoxList, CiCircleCheck } from "react-icons/ci";
import { FaBriefcase } from "react-icons/fa";
import { TfiWrite } from "react-icons/tfi";
import { Gallery } from '../gallery/Gallery';

export interface HomeProps {

}

export interface TabItems {
    title: string,
    cardTitle: string,
    content: typeof Gallery,
    icon: typeof CiShoppingTag | typeof CiPen | typeof CiCircleCheck | typeof CiBoxList,
}

export const TabsMenu: TabItems[] = [
    {
        title: "Introducción",
        cardTitle: 'Introducción',
        content: Gallery,
        icon: CiPen,
    },
    {
        title: "Portafolio",
        cardTitle: 'Portafolio',
        content: Gallery,
        icon: CiCircleCheck,
    },
    {
        title: "Tienda",
        cardTitle: 'Tienda',
        content:
            Gallery,
        icon: CiShoppingTag,
    },
    {
        title: "Encargos",
        cardTitle: 'Encargos',
        content:
            Gallery,
        icon: CiBoxList,
    },
]