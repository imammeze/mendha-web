import "@/node_modules/react-modal-video/css/modal-video.css"
import "public/assets/css/style.css"
import "public/assets/css/responsive.css"



import 'swiper/css'
// import "swiper/css/navigation"
import "swiper/css/pagination"
import 'swiper/css/free-mode';
import {niconne, poppins, tangerine} from '@/lib/font'
export const metadata = {
    title: 'Mendha Milk',
    description: 'Susu Kambing Asli Murni Purwokerto',
}

export default function RootLayout({ children }) {
    return (
        <html lang="en" className={`${niconne.variable} ${poppins.variable} ${tangerine.variable}`}>
            <body>{children}</body>
        </html>
    )
}
