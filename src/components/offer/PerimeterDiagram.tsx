"use client";

/**
 * Fig. 01: documents, model and users inside one perimeter; the link to
 * external cloud services is cut. Text is HTML-free SVG so it scales with the panel.
 */
export function PerimeterDiagram() {
  return (
    <figure>
      <svg
        className="of-diagram"
        viewBox="0 0 640 500"
        role="img"
        aria-labelledby="of-fig-title of-fig-desc"
      >
        <title id="of-fig-title">Architecture d'une IA locale</title>
        <desc id="of-fig-desc">
          Vos documents, le serveur GPU qui héberge le modèle et vos utilisateurs sont réunis dans un même périmètre.
          Aucun flux ne sort vers les services cloud externes.
        </desc>

        {/* External cloud, link cut */}
        <rect className="s-dim" x="404" y="10" width="216" height="52" rx="8" strokeDasharray="4 5" />
        <text className="t-dim" x="512" y="41" textAnchor="middle">
          Cloud externe
        </text>
        <path className="s-dim" d="M512 62V104" strokeDasharray="3 5" />
        <path className="s-alert" d="M502 76l20 16M522 76l-20 16" />
        <text className="t-alert" x="340" y="88" textAnchor="end">
          Aucun flux sortant
        </text>

        {/* Perimeter */}
        <rect className="s-perimeter" x="12" y="104" width="616" height="384" rx="14" />
        <text className="t-acc" x="36" y="140">
          Votre périmètre
        </text>

        {/* Documents */}
        <g>
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(40 ${188 + i * 82})`}>
              <path className="s-line f-soft" d="M0 0h64l16 16v40H0z" />
              <path className="s-dim" d="M64 0v16h16" />
              <path className="s-dim" d="M14 28h42M14 40h28" />
            </g>
          ))}
          <text x="40" y="170" className="t-dim">
            Documents
          </text>
        </g>

        {/* Server */}
        <g transform="translate(240 168)">
          <rect className="s-line f-ink" x="0" y="0" width="160" height="236" rx="10" />
          <text x="80" y="34" textAnchor="middle">
            Serveur IA
          </text>
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect className="s-dim" x="18" y={56 + i * 36} width="124" height="26" rx="4" />
              <circle className="f-acc" cx="34" cy={69 + i * 36} r="4" />
              <path className="s-dim" d={`M52 ${69 + i * 36}h70`} />
            </g>
          ))}
          <rect className="f-acc" x="18" y="170" width="124" height="46" rx="6" />
          <text x="80" y="199" textAnchor="middle" style={{ fill: "#fff" }}>
            GPU NVIDIA
          </text>
        </g>
        <text x="320" y="436" textAnchor="middle" className="t-dim">
          Modèle + recherche
        </text>

        {/* Users */}
        <g>
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(548 ${208 + i * 80})`}>
              <circle className="s-line f-soft" cx="0" cy="-8" r="13" />
              <path className="s-line f-soft" d="M-24 26c0-14 11-22 24-22s24 8 24 22z" />
            </g>
          ))}
          <text x="548" y="170" textAnchor="middle" className="t-dim">
            Équipe
          </text>
        </g>

        {/* Flows */}
        <path className="s-flow" d="M126 216C180 216 190 236 240 236" />
        <path className="s-flow" d="M126 298C180 298 190 298 240 298" />
        <path className="s-flow" d="M126 380C180 380 190 360 240 360" />
        <path className="s-flow" d="M400 236C450 236 470 214 520 214" />
        <path className="s-flow" d="M400 298C450 298 470 294 520 294" />
        <path className="s-flow" d="M400 360C450 360 470 374 520 374" />
      </svg>
      <figcaption className="of-fig-caption">
        FIG. 01 — Documents, modèle et utilisateurs restent dans le même périmètre.
      </figcaption>
    </figure>
  );
}
