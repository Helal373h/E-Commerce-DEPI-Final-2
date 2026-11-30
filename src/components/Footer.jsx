import React from 'react'
import { Link } from 'react-router-dom'

const columns = [
  {
    title: 'Shop',
    links: [
      ['Men', '/men'],
      ['Women', '/women'],
      ['Footwear', '/footwear'],
      ['Accessories', '/accessories'],
      ['Archive', '/archive'],
    ],
  },
  {
    title: 'Support',
    links: [
      ['Orders', '/orders'],
      ['Shipping', '/shipping'],
      ['Returns', '/returns'],
      ['Size Guide', '/size-guide'],
      ['Contact', '/contact'],
    ],
  },
  {
    title: 'Brand',
    links: [
      ['Our Story', '/our-story'],
      ['Sustainability', '/sustainability'],
      ['Editorial', '/editorial'],
      ['Careers', '/careers'],
    ],
  },
]

export default function Footer() {
  return (
    <footer className="w-full border-t border-gray-200 bg-white">
      <div className="mx-auto w-full max-w-[1440px] px-5 py-10 sm:px-8 lg:px-10 lg:py-12">
        <div className="flex flex-col gap-12 lg:flex-row lg:justify-between lg:gap-16">
          <div className="w-full max-w-[480px]">
            <p className="text-xs font-semibold tracking-wide text-blue-600">
              LIMITED DROPS &amp; EDITORIAL
            </p>
            <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-black sm:text-3xl">
              ACCESS THE VAULT
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#444444]">
              Subscribe to gain private access codes to seasonal drops,
              structural lookbooks, and nocturnal capsules before general
              release.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <input
                type="email"
                aria-label="Email address"
                placeholder="ENTER YOUR EMAIL"
                className="h-12 w-full min-w-0 rounded-xl border border-gray-200 bg-[#F5F5F5] px-4 text-base outline-none placeholder:text-sm placeholder:text-gray-500 focus:border-blue-600 sm:flex-1 sm:text-sm"
              />
              <button className="h-12 shrink-0 rounded-xl bg-blue-600 px-6 text-sm font-semibold text-white transition-colors hover:bg-blue-700">
                JOIN
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 text-sm text-[#444444] sm:grid-cols-3 lg:flex lg:gap-12 xl:gap-24">
            {columns.map((column) => (
              <div key={column.title}>
                <h3 className="mb-4 font-bold uppercase text-black">{column.title}</h3>
                <ul className="m-0 flex list-none flex-col gap-3 p-0">
                  {column.links.map(([label, to]) => (
                    <li key={to}>
                      <Link to={to} className="transition-colors hover:text-blue-600">
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 border-t border-gray-200 pt-6 text-center text-xs uppercase tracking-wide text-[#444444]">
          &copy; 2024 URBANOVA. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
