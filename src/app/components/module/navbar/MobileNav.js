"use client"
import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const links = [
    {
        name: "Home",
        path: "/",
    },
    {
        name: "SEO",
        path: "/seo",
    },
    {
        name: "Web Design",
        path: "/web-design",
    },
    {
        name: "Programming",
        path: "/programing",
    },
    {
        name: "Portfolio",
        path: "/portfolios",
    },
    {
        name: "Articles",
        path: "/articles",
    },
    {
        name: "About Us",
        path: "/about-us",
    },
    {
        name: "Contact Us",
        path: "/contact-us",
    }
];

function MobileNav() {
    const pathName = usePathname()
    return (
        <nav className='flex flex-col items-start gap-y-5 text-primary text-base pt-4'>
            {links.map((link, index) => {
                return (
                    <Link 
                        href={link.path} 
                        key={index} 
                        className={`${link.path === pathName && "text-secondery"
                        } font-medium hover:text-secondery transition-all`}
                    >
                        {link.name}
                    </Link>
                )
            })}
        </nav>
    )
}

export default MobileNav;
