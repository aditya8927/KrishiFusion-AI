/**
 * Dynamic top-view SVG diagram of the recommended agricultural field.
 * Adapts layout, patterns, labels, and legend to the selected farming system.
 * Explicitly presented as a conceptual layout rather than a construction blueprint.
 */
function inferPattern(recommendation) {
  const name = `${recommendation?.name || ''} ${recommendation?.technique || ''}`.toLowerCase();
  if (name.includes('fish') || name.includes('makhana') || name.includes('aquaculture')) {
    return 'rice-fish';
  }
  if (name.includes('duck')) return 'rice-duck';
  if (name.includes('bee') || name.includes('apiculture')) return 'mustard-beekeeping';
  if (name.includes('mango') || name.includes('orchard') || name.includes('agroforestry')) {
    return 'mango-vegetables';
  }
  return 'row-intercrop';
}

export default function FieldVisualizerSVG({ recommendation }) {
  const pattern = inferPattern(recommendation);
  const allocations = Array.isArray(recommendation?.landAllocation)
    ? recommendation.landAllocation
    : [];
  const activities = recommendation?.activities || [];

  const primaryLabel = activities[0] || allocations[0]?.activity || 'Main Crop';
  const secondaryLabel = activities[1] || allocations[1]?.activity || 'Companion Activity';

  return (
    <div className="kf-card p-5 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h3 className="text-lg font-bold text-[#1F2937]">
            Conceptual Field Layout (Top View)
          </h3>
          <p className="text-xs text-gray-600">
            Adapted for: <span className="font-semibold text-[#166534]">{recommendation?.name}</span>
          </p>
        </div>
        <span className="inline-block text-xs font-medium bg-amber-50 text-[#D97706] border border-amber-200 px-3 py-1 rounded-full">
          Conceptual layout — not a construction blueprint
        </span>
      </div>

      <div className="w-full overflow-hidden rounded-xl border border-gray-200 bg-[#FAFAF7] p-2">
        {pattern === 'rice-fish' && (
          <svg
            viewBox="0 0 560 300"
            className="w-full h-auto"
            role="img"
            aria-label={`Conceptual top-view layout of ${recommendation?.name} with main crop plot, fish refuge trench, and raised earthen bund`}
          >
            {/* Outer Raised Bund */}
            <rect x="14" y="14" width="532" height="272" rx="14" fill="#FDE68A" stroke="#92400E" strokeWidth="3" />
            <text x="280" y="34" textAnchor="middle" fontSize="12" fontWeight="700" fill="#78350F">
              Raised Protective Bund (with screened water inlet/outlet & optional bund crops)
            </text>

            {/* Main Paddy / Makhana Plot */}
            <rect x="42" y="48" width="335" height="212" rx="8" fill="#BBF7D0" stroke="#166534" strokeWidth="2" />
            {[75, 115, 155, 195, 235].map((y) => (
              <line key={y} x1="58" y1={y} x2="360" y2={y} stroke="#166534" strokeWidth="2" strokeDasharray="8 6" />
            ))}
            <rect x="115" y="132" width="190" height="36" rx="8" fill="#FFFFFF" fillOpacity="0.92" stroke="#166534" />
            <text x="210" y="154" textAnchor="middle" fontSize="13" fontWeight="700" fill="#166534">
              {primaryLabel} Area
            </text>

            {/* Fish Refuge Trench */}
            <rect x="388" y="48" width="130" height="212" rx="8" fill="#BAE6FD" stroke="#0369A1" strokeWidth="2.5" />
            <circle cx="430" cy="105" r="5" fill="#0284C7" />
            <circle cx="465" cy="185" r="5" fill="#0284C7" />
            <rect x="398" y="132" width="110" height="36" rx="8" fill="#FFFFFF" fillOpacity="0.92" stroke="#0369A1" />
            <text x="453" y="154" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0369A1">
              Fish Refuge
            </text>

            {/* Mesh Screen Markers */}
            <rect x="34" y="136" width="16" height="28" fill="#DC2626" rx="3" />
            <rect x="510" y="136" width="16" height="28" fill="#DC2626" rx="3" />
          </svg>
        )}

        {pattern === 'rice-duck' && (
          <svg
            viewBox="0 0 560 300"
            className="w-full h-auto"
            role="img"
            aria-label={`Conceptual top-view layout of ${recommendation?.name} with wide-spaced paddy rows, predator net boundary, and bund duck shelter`}
          >
            <rect x="16" y="16" width="528" height="268" rx="14" fill="#FEF3C7" stroke="#166534" strokeWidth="3" strokeDasharray="10 4" />
            <text x="280" y="35" textAnchor="middle" fontSize="12" fontWeight="700" fill="#166534">
              Perimeter Predator-Protection Netting & Bund
            </text>

            <rect x="40" y="50" width="365" height="210" rx="8" fill="#BBF7D0" stroke="#166534" strokeWidth="2" />
            {[80, 115, 150, 185, 220].map((y) => (
              <line key={y} x1="56" y1={y} x2="388" y2={y} stroke="#15803D" strokeWidth="3" strokeDasharray="10 8" />
            ))}
            <rect x="115" y="130" width="215" height="40" rx="8" fill="#FFFFFF" fillOpacity="0.92" stroke="#166534" />
            <text x="222" y="154" textAnchor="middle" fontSize="13" fontWeight="700" fill="#166534">
              {primaryLabel} + Foraging Ducks
            </text>

            <rect x="420" y="58" width="102" height="90" rx="10" fill="#FDE68A" stroke="#92400E" strokeWidth="2" />
            <text x="471" y="98" textAnchor="middle" fontSize="12" fontWeight="700" fill="#78350F">
              Night Duck
            </text>
            <text x="471" y="116" textAnchor="middle" fontSize="12" fontWeight="700" fill="#78350F">
              Shelter
            </text>

            <rect x="420" y="165" width="102" height="90" rx="10" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
            <text x="471" y="214" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0369A1">
              Water Sump
            </text>
          </svg>
        )}

        {pattern === 'mustard-beekeeping' && (
          <svg
            viewBox="0 0 560 300"
            className="w-full h-auto"
            role="img"
            aria-label={`Conceptual top-view layout of ${recommendation?.name} showing flowering crop field and shaded field-edge bee boxes`}
          >
            <rect x="16" y="16" width="528" height="268" rx="14" fill="#FEF9C3" stroke="#CA8A04" strokeWidth="2.5" />
            <rect x="38" y="42" width="365" height="216" rx="10" fill="#FDE047" fillOpacity="0.65" stroke="#A16207" strokeWidth="2" />
            {[75, 115, 155, 195, 230].map((y) => (
              <line key={y} x1="56" y1={y} x2="385" y2={y} stroke="#CA8A04" strokeWidth="2" strokeDasharray="6 6" />
            ))}
            <rect x="118" y="130" width="205" height="40" rx="8" fill="#FFFFFF" fillOpacity="0.94" stroke="#A16207" />
            <text x="220" y="154" textAnchor="middle" fontSize="13" fontWeight="700" fill="#854D0E">
              {primaryLabel} Forage Field
            </text>

            {/* Shaded Bee Yard on Field Edge */}
            <rect x="420" y="42" width="104" height="216" rx="10" fill="#DCFCE7" stroke="#166534" strokeWidth="2" />
            <text x="472" y="66" textAnchor="middle" fontSize="12" fontWeight="700" fill="#166534">
              Shaded Edge
            </text>
            {[86, 128, 170].map((hy) => (
              <rect key={hy} x="444" y={hy} width="56" height="28" rx="5" fill="#F59E0B" stroke="#78350F" strokeWidth="1.8" />
            ))}
            <circle cx="472" cy="226" r="14" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.8" />
            <text x="472" y="250" textAnchor="middle" fontSize="10" fontWeight="600" fill="#0369A1">
              Clean Water Dish
            </text>
          </svg>
        )}

        {pattern === 'mango-vegetables' && (
          <svg
            viewBox="0 0 560 300"
            className="w-full h-auto"
            role="img"
            aria-label={`Conceptual top-view layout of ${recommendation?.name} showing orchard trees with clear root basins and intercrop alleys`}
          >
            <rect x="16" y="16" width="528" height="268" rx="14" fill="#DCFCE7" stroke="#166534" strokeWidth="2.5" />
            {/* Intercrop Alleys */}
            <rect x="42" y="96" width="476" height="42" rx="6" fill="#86EFAC" stroke="#15803D" strokeDasharray="5 4" />
            <rect x="42" y="168" width="476" height="42" rx="6" fill="#86EFAC" stroke="#15803D" strokeDasharray="5 4" />
            <text x="280" y="121" textAnchor="middle" fontSize="12" fontWeight="700" fill="#166534">
              Sunlit / Partial-Shade Alley: {secondaryLabel}
            </text>
            <text x="280" y="193" textAnchor="middle" fontSize="12" fontWeight="700" fill="#166534">
              Intercrop Beds (Outside Tree Root Basins)
            </text>

            {/* Orchard Trees */}
            {[95, 220, 345, 465].map((tx) =>
              [58, 244].map((ty) => (
                <g key={`${tx}-${ty}`}>
                  <circle cx={tx} cy={ty} r="26" fill="#22C55E" fillOpacity="0.35" stroke="#166534" strokeWidth="2" strokeDasharray="3 3" />
                  <circle cx={tx} cy={ty} r="14" fill="#166534" />
                </g>
              ))
            )}
          </svg>
        )}

        {pattern === 'row-intercrop' && (
          <svg
            viewBox="0 0 560 300"
            className="w-full h-auto"
            role="img"
            aria-label={`Conceptual top-view layout of ${recommendation?.name} showing alternating compatible crop rows on the same field`}
          >
            <rect x="16" y="16" width="528" height="268" rx="14" fill="#F0FDF4" stroke="#166534" strokeWidth="2.5" />
            <text x="280" y="38" textAnchor="middle" fontSize="12" fontWeight="700" fill="#166534">
              Alternating / Strip Cropping on Shared Field (with Field Bunds)
            </text>

            {[56, 108, 160, 212].map((y) => (
              <g key={y}>
                <rect x="42" y={y} width="476" height="22" rx="6" fill="#166534" fillOpacity="0.85" />
                <text x="280" y={y + 15} textAnchor="middle" fontSize="11" fontWeight="600" fill="#FFFFFF">
                  {primaryLabel} Rows
                </text>
                <rect x="42" y={y + 27} width="476" height="18" rx="5" fill="#22C55E" fillOpacity="0.35" stroke="#166534" />
                <text x="280" y={y + 40} textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#166534">
                  {secondaryLabel} Inter-Row / Strip
                </text>
              </g>
            ))}
          </svg>
        )}
      </div>

      {/* Land Allocation & Color Legend */}
      {allocations.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {allocations.map((alloc, idx) => (
            <div
              key={`${alloc.activity}-${idx}`}
              className="flex items-start gap-3 bg-[#FAFAF7] border border-gray-200 rounded-xl p-3"
            >
              <span
                className={`w-3.5 h-3.5 rounded-sm shrink-0 mt-1 ${
                  idx === 0 ? 'bg-[#166534]' : idx === 1 ? 'bg-[#0284C7]' : 'bg-[#D97706]'
                }`}
                aria-hidden="true"
              />
              <div className="text-xs">
                <p className="font-bold text-[#1F2937]">
                  {alloc.activity}{' '}
                  {alloc.areaPercentage > 0 && (
                    <span className="text-[#166534]">({alloc.areaPercentage}% share)</span>
                  )}
                </p>
                <p className="text-gray-600 mt-0.5">{alloc.description}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      <p className="text-xs text-gray-500">
        Note: Overlapping practices (such as beekeeping on field edges, or fish swimming into flooded
        paddy) share the same total farm area rather than needing separate plots.
      </p>
    </div>
  );
}
