import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { ImageResponse } from 'next/og';
import config from '../../config.json';
import themes from '../../themes.json';

export const alt = `${config.name} – ${config.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const colors = themes.default.dark;

export default async function OpengraphImage() {
  const font = await readFile(
    path.join(process.cwd(), 'public/assets/fonts/Hack-Regular.ttf'),
  );

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        padding: 24,
        display: 'flex',
        background: colors.background,
        color: colors.foreground,
        fontFamily: 'Hack',
      }}
    >
      <div
        style={{
          flex: 1,
          padding: 56,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          border: `4px solid ${colors.yellow}`,
          borderRadius: 12,
          fontSize: 34,
        }}
      >
        <div style={{ display: 'flex' }}>
          <span style={{ color: colors.yellow }}>{config.ps1_username}</span>
          <span style={{ color: colors.gray }}>@</span>
          <span style={{ color: colors.green }}>{config.ps1_hostname}</span>
          <span style={{ color: colors.gray, marginRight: 20 }}>:$ ~</span>
          <span>about</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontSize: 76 }}>{config.name}</span>
          <span style={{ marginTop: 20, color: colors.gray }}>
            Midlevel Software Engineer @ QNB Sigorta
          </span>
        </div>
        <span style={{ color: colors.blue }}>{new URL(config.url).host}</span>
      </div>
    </div>,
    { ...size, fonts: [{ name: 'Hack', data: font, style: 'normal' }] },
  );
}
