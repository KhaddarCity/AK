import { BRAND, BRAND_LINE } from '../brand.js'

// AK monogram: the two letters in a soft arch, with the brand line beside it.
export default function Logo({ line = true, mark = true }) {
  return (
    <span className="logo">
      {mark && <span className="logo-mark" aria-hidden="true">{BRAND}</span>}
      <span className="logo-text">
        <span className="logo-name">{BRAND}</span>
        {line && <span className="logo-line">{BRAND_LINE}</span>}
      </span>
    </span>
  )
}
