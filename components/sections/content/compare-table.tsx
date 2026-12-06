import {
  COMPARISON_COLUMNS,
  COMPARISON_ROWS,
  type ComparisonCell,
} from "@/components/sections/comparison/comparison-data";

/**
 * The homepage comparison matrix (comparison-data.ts) as a plain, readable
 * table for /compare. Same data, so the two can never disagree; plain text
 * instead of the homepage's tick glyphs, because here the job is to be read
 * and quoted, not scanned.
 *
 * Below md the five columns can't fit, so it reflows into one block per option
 * (the site's rule: content reflows on mobile, it doesn't side-scroll). Both
 * layouts are in the markup; the hidden one is display:none, so assistive tech
 * only meets the visible one.
 */

function cellText(cell: ComparisonCell): string {
  if (cell === "check") return "yes";
  if (cell === "dash") return "no";
  return cell;
}

export default function CompareTable() {
  return (
    <>
      <table className="w-full border-collapse text-left text-body font-light leading-[1.5] tracking-[0.02em] text-white/90 max-md:hidden">
        <thead>
          <tr>
            <td className="border-b border-white/50 pb-[12px]" />
            {COMPARISON_COLUMNS.map((column, i) => (
              <th
                key={column}
                scope="col"
                className={`border-b border-white/50 pb-[12px] pl-[16px] align-bottom font-medium ${i === 0 ? "text-white" : "text-white/80"}`}
              >
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {COMPARISON_ROWS.map(({ label, cells }) => (
            <tr key={label} className="border-b border-white/20 last:border-b-0">
              <th
                scope="row"
                className="py-[14px] pr-[16px] align-top font-medium text-white"
              >
                {label}
              </th>
              {cells.map((cell, i) => (
                <td
                  key={COMPARISON_COLUMNS[i]}
                  className={`py-[14px] pl-[16px] align-top ${i === 0 ? "font-medium text-white" : "text-white/70"}`}
                >
                  {cellText(cell)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      <div className="hidden flex-col gap-[24px] max-md:flex">
        {COMPARISON_COLUMNS.map((column, col) => (
          <div key={column} className="flex flex-col gap-[8px]">
            <h3 className="text-body font-medium leading-[1.5] text-white">
              {column}
            </h3>
            <dl className="grid grid-cols-[auto_1fr] gap-x-[16px] gap-y-[6px] text-body font-light leading-[1.5] tracking-[0.02em]">
              {COMPARISON_ROWS.map(({ label, cells }) => (
                <div key={label} className="contents">
                  <dt className="text-white/70">{label}</dt>
                  <dd className="text-white">{cellText(cells[col])}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </>
  );
}
