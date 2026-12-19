export function HeroArtwork() {
  return (
    <svg
      className="block h-auto max-h-[680px] w-full max-w-[670px] overflow-visible"
      viewBox="0 0 720 760"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient
          id="halo"
          cx="0"
          cy="0"
          r="1"
          gradientTransform="matrix(0 325 -325 0 360 366)"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#5FAD41" stopOpacity=".23" />
          <stop offset=".62" stopColor="#5FAD41" stopOpacity=".08" />
          <stop offset="1" stopColor="#14562B" stopOpacity="0" />
        </radialGradient>
        <linearGradient
          id="shell"
          x1="144"
          y1="264"
          x2="568"
          y2="612"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#C9A227" />
          <stop offset=".32" stopColor="#5FAD41" />
          <stop offset=".68" stopColor="#14562B" />
          <stop offset="1" stopColor="#8B5E3C" />
        </linearGradient>
        <linearGradient
          id="shellEdge"
          x1="206"
          y1="365"
          x2="534"
          y2="551"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#F5EFE0" stopOpacity=".8" />
          <stop offset=".45" stopColor="#5FAD41" stopOpacity=".32" />
          <stop offset="1" stopColor="#C9A227" stopOpacity=".75" />
        </linearGradient>
        <linearGradient
          id="figure"
          x1="275"
          y1="327"
          x2="468"
          y2="547"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#F5EFE0" />
          <stop offset=".5" stopColor="#DCE8D4" />
          <stop offset="1" stopColor="#5FAD41" />
        </linearGradient>
        <linearGradient
          id="figureShade"
          x1="237"
          y1="387"
          x2="516"
          y2="546"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#5FAD41" />
          <stop offset=".52" stopColor="#F5EFE0" />
          <stop offset="1" stopColor="#14562B" />
        </linearGradient>
        <linearGradient
          id="goldLine"
          x1="148"
          y1="168"
          x2="579"
          y2="591"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#C9A227" stopOpacity=".1" />
          <stop offset=".5" stopColor="#C9A227" stopOpacity=".55" />
          <stop offset="1" stopColor="#C9A227" stopOpacity=".08" />
        </linearGradient>
        <filter
          id="softShadow"
          x="119"
          y="221"
          width="488"
          height="452"
          colorInterpolationFilters="sRGB"
          filterUnits="userSpaceOnUse"
        >
          <feGaussianBlur stdDeviation="18" />
        </filter>
        <filter
          id="figureShadow"
          x="207"
          y="305"
          width="312"
          height="311"
          colorInterpolationFilters="sRGB"
          filterUnits="userSpaceOnUse"
        >
          <feGaussianBlur stdDeviation="10" />
        </filter>
      </defs>

      <circle cx="360" cy="366" r="325" fill="url(#halo)" />
      <g className="[transform-box:view-box] origin-[360px_370px] motion-safe:animate-[hero-orbit_80s_linear_infinite]">
        <ellipse cx="360" cy="370" rx="255" ry="293" stroke="url(#goldLine)" />
        <ellipse
          cx="360"
          cy="370"
          rx="219"
          ry="252"
          stroke="#F5EFE0"
          strokeOpacity=".13"
        />
        <path
          d="M142 333C159 209 251 118 360 118C486 118 588 231 588 370"
          stroke="#F5EFE0"
          strokeOpacity=".16"
        />
        <circle cx="150" cy="330" r="3" fill="#C9A227" />
        <circle cx="571" cy="252" r="2.5" fill="#C9A227" />
      </g>

      <ellipse
        cx="363"
        cy="563"
        rx="196"
        ry="58"
        fill="#0B2414"
        fillOpacity=".52"
        filter="url(#softShadow)"
      />

      <g className="[transform-box:view-box] origin-center motion-safe:animate-[hero-float_8s_ease-in-out_infinite]">
        <circle cx="527" cy="214" r="25" fill="#5FAD41" fillOpacity=".14" />
        <circle cx="527" cy="214" r="13" fill="#C9A227" fillOpacity=".7" />
        <circle cx="527" cy="214" r="6" fill="#F5EFE0" />
        <circle cx="180" cy="456" r="16" fill="#C9A227" fillOpacity=".14" />
        <circle cx="180" cy="456" r="7" fill="#C9A227" fillOpacity=".8" />
        <path
          d="M552 404L561 421L579 430L561 438L552 456L544 438L526 430L544 421L552 404Z"
          fill="#C9A227"
          fillOpacity=".7"
        />
      </g>

      <path
        d="M133 513C160 433 207 374 266 356C298 346 323 362 337 386C346 402 350 423 352 442C358 410 371 384 394 369C431 344 472 352 508 381C548 414 575 464 591 519C548 494 507 486 469 497C425 510 394 553 358 579C323 552 290 514 247 500C210 488 172 493 133 513Z"
        fill="#0B2414"
        fillOpacity=".7"
        filter="url(#figureShadow)"
      />

      <path
        d="M128 489C157 408 207 347 267 330C300 321 326 339 340 366C346 378 350 393 352 409C359 374 376 347 402 333C439 313 478 324 512 351C559 389 588 449 602 508C553 476 508 465 465 477C421 489 389 530 358 552C324 529 293 489 249 477C210 466 168 473 128 489Z"
        fill="url(#shell)"
        fillOpacity=".85"
        stroke="url(#shellEdge)"
        strokeWidth="1.5"
      />
      <path
        d="M145 475C173 410 214 365 265 349C296 340 318 359 331 388M582 490C558 426 527 378 490 354C459 334 429 337 404 355"
        stroke="#F5EFE0"
        strokeOpacity=".47"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M146 489C185 478 221 480 252 489C297 502 324 537 358 561C390 538 422 502 465 489C503 478 544 483 584 500"
        stroke="#C9A227"
        strokeOpacity=".37"
        strokeWidth="1"
      />

      <g className="[transform-box:view-box] origin-[360px_540px] motion-safe:animate-[hero-float_7s_ease-in-out_infinite]">
        <ellipse
          cx="359"
          cy="553"
          rx="122"
          ry="21"
          fill="#0B2414"
          fillOpacity=".48"
        />

        <circle cx="286" cy="350" r="23" fill="url(#figureShade)" />
        <path
          d="M251 487C254 446 261 411 269 388C274 374 281 368 291 368C303 368 310 378 315 394L329 453L313 490H251Z"
          fill="url(#figureShade)"
        />
        <path
          d="M273 393L247 437L231 465"
          stroke="#F5EFE0"
          strokeWidth="16"
          strokeLinecap="round"
        />
        <path
          d="M303 395L327 427L339 462"
          stroke="#F5EFE0"
          strokeWidth="15"
          strokeLinecap="round"
        />
        <path
          d="M276 478L266 532M302 479L309 532"
          stroke="#5FAD41"
          strokeWidth="17"
          strokeLinecap="round"
        />

        <circle cx="435" cy="352" r="22" fill="url(#figureShade)" />
        <path
          d="M401 487C404 446 410 411 418 389C423 375 431 369 441 369C453 369 460 379 465 395L479 454L463 490H401Z"
          fill="url(#figureShade)"
        />
        <path
          d="M421 394L395 430L380 463"
          stroke="#5FAD41"
          strokeWidth="15"
          strokeLinecap="round"
        />
        <path
          d="M451 395L476 425L490 462"
          stroke="#F5EFE0"
          strokeWidth="15"
          strokeLinecap="round"
        />
        <path
          d="M426 479L416 532M452 480L460 532"
          stroke="#5FAD41"
          strokeWidth="17"
          strokeLinecap="round"
        />

        <circle cx="360" cy="317" r="28" fill="url(#figure)" />
        <path
          d="M318 489C320 438 328 392 338 364C343 348 351 341 362 341C376 341 384 352 390 370L407 447L390 492L318 489Z"
          fill="url(#figure)"
        />
        <path
          d="M340 372L308 416L292 455"
          stroke="#C9A227"
          strokeWidth="19"
          strokeLinecap="round"
        />
        <path
          d="M382 372L412 412L428 450"
          stroke="#F5EFE0"
          strokeWidth="19"
          strokeLinecap="round"
        />
        <path
          d="M342 485L332 548M379 486L388 548"
          stroke="#5FAD41"
          strokeWidth="21"
          strokeLinecap="round"
        />

        <path
          d="M286 329C281 319 283 308 291 301M435 330C440 320 438 310 431 304M360 284C354 272 357 261 365 254"
          stroke="#F2E6C7"
          strokeOpacity=".65"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </g>

      <path
        d="M185 599C238 622 292 635 358 635C424 635 478 622 531 599"
        stroke="#C9BA89"
        strokeOpacity=".32"
      />
      <path
        d="M231 622C271 635 314 642 358 642C402 642 445 635 485 622"
        stroke="#D8D0B0"
        strokeOpacity=".16"
      />
    </svg>
  );
}
