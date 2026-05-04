type App = {
  name: string;
  src: string;
};

const row1Apps: App[] = [
  { name: 'Gmail', src: '/images/app-gmail.webp' },
  { name: 'Google Calendar', src: '/images/app-gcalendar.webp' },
  { name: 'Google Drive', src: '/images/app-drive.webp' },
  { name: 'Figma', src: '/images/app-figma.webp' },
  { name: 'Trello', src: '/images/app-trello.webp' },
];

const row2Apps: App[] = [
  { name: 'WhatsApp', src: '/images/app-whatsapp.webp' },
  { name: 'Telegram', src: '/images/app-telegram.webp' },
  { name: 'Slack', src: '/images/app-slack.webp' },
  { name: 'GitHub', src: '/images/app-github.webp' },
  { name: 'Signal', src: '/images/app-signal.webp' },
  { name: 'Discord', src: '/images/app-discord.webp' },
];

function AppIcon({ app }: { app: App }) {
  return (
    <div
      className="w-20 h-20 rounded-2xl overflow-hidden border"
      style={{ borderColor: '#3A322A', background: 'oklch(0.14 0.012 65)' }}
    >
      <img src={app.src} alt={app.name} className="w-full h-full object-cover" />
    </div>
  );
}

export function ConnectedAppsSection() {
  return (
    <section style={{ padding: '80px 82px', textAlign: 'center' }}>
      <h2
        className="font-black uppercase"
        style={{ fontSize: '64px', fontWeight: 800, color: '#ECE4D7', marginBottom: '16px' }}
      >
        CONNECTED TO{' '}
        <span style={{ color: '#D4A574' }}>100+</span>{' '}
        APPS
      </h2>
      <p
        style={{ fontSize: '18px', color: '#B3A692', marginBottom: '48px' }}
      >
        Bring your daily tools into one assistant
      </p>

      {/* Row 1 */}
      <div className="flex justify-center gap-4 mb-4">
        {row1Apps.map((app) => (
          <AppIcon key={app.name} app={app} />
        ))}
      </div>

      {/* Row 2 */}
      <div className="flex justify-center gap-4">
        {row2Apps.map((app) => (
          <AppIcon key={app.name} app={app} />
        ))}
      </div>
    </section>
  );
}
