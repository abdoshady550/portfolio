const TOP_ROW = [
  '.NET 10 Microservices',
  'ASP.NET Core Web API',
  'Transactional Outbox',
  'OpenTelemetry & Grafana',
  'PostgreSQL & SQL Server',
  'Flutter Clean Architecture',
];

const BOTTOM_ROW = [
  'C# / .NET 10',
  'WOLVERINE CQRS',
  'YARP GATEWAY',
  'RABBITMQ',
  'OPENIDDICT OAUTH2',
  '.NET ASPIRE',
  'TESTCONTAINERS',
  'FLUTTER BLOC',
  'REDIS HYBRIDCACHE',
  'FIREBASE FCM',
];

export function KineticMarquee() {
  return (
    <div className="marquee-band" aria-label="Core engineering capabilities">
      <div className="marquee-track">
        {[...TOP_ROW, ...TOP_ROW].map((item, idx) => (
          <span key={`${item}-${idx}`} className="marquee-item">
            <span>{item}</span>
            <span className="marquee-sep" aria-hidden="true">
              ✦
            </span>
          </span>
        ))}
      </div>

      <div className="marquee-track reverse">
        {[...BOTTOM_ROW, ...BOTTOM_ROW].map((item, idx) => (
          <span key={`${item}-${idx}`} className="marquee-item mono">
            <span>{item}</span>
            <span className="marquee-sep" aria-hidden="true">
              /
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
