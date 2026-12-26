'use client'

import { useState } from 'react'

export default function MaskPortrait() {
  const [lifted, setLifted] = useState(false)

  return (
    <div className="mx-auto w-full max-w-lg">
      <svg viewBox="0 0 640 700" role="img" aria-label={
      lifted
      ? 'Illustration of a woman in a tall blue gele, holding her mask down and showing her face'
      : 'Illustration of a woman in a tall blue gele, holding a mask to her face'
      } className="block h-auto w-full">
      <defs>
      <linearGradient id="gA" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#E8F9FF" /><stop offset="1" stopColor="#9DBBF5" /></linearGradient>
      <linearGradient id="gB" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#C4D9FF" /><stop offset="1" stopColor="#7F9FE6" /></linearGradient>
      <linearGradient id="sk" x1="0" y1="0" x2="1" y2=".6"><stop offset="0" stopColor="#8A5238" /><stop offset="1" stopColor="#5E3322" /></linearGradient>
      <linearGradient id="dr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#6F5DD6" /><stop offset="1" stopColor="#40338F" /></linearGradient>
      </defs>
      <circle cx="350" cy="350" r="290" fill="#D9D1FF" />
      <path d="M118 700c4-92 66-138 168-160h122c98 20 160 66 170 160z" fill="url(#dr)" />
      <path d="M286 540c-8 46 118 48 122 0l-4-92H292z" fill="#5E3322" />
      <path d="M292 470c26 40 84 42 114 4l1 34c-34 26-84 24-116-2z" fill="#4A2718" />
      <path d="M230 545c40 60 190 66 240 2l24 12c-50 86-240 80-290-2z" fill="#8F7DF0" />
      <path d="M236 258c-6 60 0 130 28 176 22 36 58 58 86 58 32 0 66-24 86-60 26-48 32-116 24-176z" fill="url(#sk)" />
      <path d="M236 334c-18-6-26 12-20 34 4 16 16 26 28 22zM460 332c18-6 27 12 20 34-4 16-16 26-28 22z" fill="#6B3B28" />
      <circle cx="222" cy="408" r="11" fill="#FBFBFB" /><circle cx="222" cy="432" r="16" fill="#E8F9FF" />
      <circle cx="476" cy="406" r="11" fill="#FBFBFB" /><circle cx="476" cy="430" r="16" fill="#E8F9FF" />
      <path d="M272 318c14-14 40-16 58-4M370 314c18-12 44-10 58 4" stroke="#2A1710" strokeWidth="8" strokeLinecap="round" fill="none" />
      <path d="M276 344c14-12 36-12 50 2-14 10-36 10-50-2zM374 346c14-14 36-14 50-2-14 12-36 12-50 2z" fill="#FBFBFB" />
      <circle cx="302" cy="344" r="9" fill="#2A1710" /><circle cx="398" cy="344" r="9" fill="#2A1710" />
      <path d="M272 343c16-17 40-16 56 2M372 345c16-18 40-19 56-2" stroke="#2A1710" strokeWidth="5" strokeLinecap="round" fill="none" />
      <path d="M352 350c-4 22-12 40-18 50 6 10 24 10 32 2" stroke="#45230F" strokeWidth="5" strokeLinecap="round" fill="none" />
      <path d="M306 436c14-10 28-14 44-8 16-6 30-2 44 8-12 24-28 30-44 30s-32-8-44-30z" fill="#A63F63" />
      <path d="M306 436c30 8 58 8 88 0" stroke="#6E2340" strokeWidth="4" strokeLinecap="round" fill="none" />
      <path d="M200 292C110 250 96 150 170 100c-8-46 60-90 120-66 50-50 160-30 176 34 84 0 118 96 62 148 6 40-22 74-60 80-70-34-190-36-268-4z" fill="url(#gB)" />
      <path d="M210 280c-40-70 0-160 96-200 30 60 10 150-60 196z" fill="url(#gA)" />
      <path d="M306 80c80-40 180 0 196 84-50 60-150 60-200 14 16-30 18-66 4-98z" fill="#AFC8FB" />
      <path d="M250 276c60-80 180-110 278-60 0 40-26 72-60 80-66-32-150-40-218-20z" fill="url(#gA)" />
      <path d="M170 100c60-10 110 0 136 40M290 34c40 30 40 90 12 144M466 68c-30 40-90 90-164 110" stroke="#5F82D0" strokeWidth="4" fill="none" strokeLinecap="round" />
      <g
      className="transition-transform duration-700 ease-out"
      style={{
      transformOrigin: '360px 360px',
      transform: lifted ? 'translate(84px, 205px) rotate(13deg) scale(0.8)' : 'none',
      }}
      >
      <path d="M490 398 588 640" stroke="#2E2B3B" strokeWidth="13" strokeLinecap="round" />
      <path d="M226 300c38-20 88-14 124 20 36-34 88-40 126-20 26 14 34 38 28 70-8 44-46 62-88 58-28-2-50-16-66-36-16 20-38 34-66 36-42 4-78-14-86-58-6-32 2-56 28-70z" fill="#FBFBFB" />
      <path d="M226 300c38-20 88-14 124 20 36-34 88-40 126-20 26 14 34 38 28 70-2 10-5 18-9 25-4-60-90-78-145-37-54-40-140-24-145 36-3-7-6-15-7-24-6-32 2-56 28-70z" fill="#E8F9FF" />
      <path d="M266 350c18-14 44-12 58 8-18 14-42 12-58-8zM434 350c-18-14-44-12-58 8 18 14 42 12 58-8z" fill="#2E2B3B" />
      <path d="M232 318c10-6 22-9 34-8M468 318c-10-6-22-9-34-8" stroke="#8F7DF0" strokeWidth="6" strokeLinecap="round" fill="none" />
      </g>
      <path d="M556 700c-14-50-10-86 12-110 14-16 40-12 48 8 12 32 18 66 18 102z" fill="#7A4630" />
      <path d="M556 604c20-12 44-10 58 4M552 626c22-12 48-10 62 6M556 650c20-10 42-8 54 6" stroke="#5E3322" strokeWidth="5" strokeLinecap="round" fill="none" />
      </svg>
      <div className="mt-5 text-center">
        <button
          type="button"
          onClick={() => setLifted(!lifted)}
          className="rounded-pill border-2 border-ink px-7 py-3 font-bold transition-colors hover:bg-ink hover:text-bg"
        >
          {lifted ? 'Put the mask back' : 'Lift the mask'}
        </button>
      </div>
    </div>
  )
}
