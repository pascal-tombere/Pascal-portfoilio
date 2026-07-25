import { ImageResponse } from 'next/og'
import fs from 'fs'
import path from 'path'

const INSTRUMENT_SERIF_URL =
    'https://fonts.gstatic.com/s/instrumentserif/v5/jizBRFtNs2ka5fXjeivQ4LroWlx-2zI.ttf'

export const alt = 'Pascal Tombere Portfolio'
export const size = {
    width: 1200,
    height: 630,
}
export const contentType = 'image/png'

export default async function Image() {
    const fontResponse = await fetch(INSTRUMENT_SERIF_URL)
    if (!fontResponse.ok) {
        throw new Error(`Failed to load Instrument Serif: ${fontResponse.status}`)
    }
    const fontData = await fontResponse.arrayBuffer()
    const imageData = fs.readFileSync(path.join(process.cwd(), 'public/favicon.jpg'))
    const base64Image = Buffer.from(imageData).toString('base64')
    const imageSrc = `data:image/jpeg;base64,${base64Image}`

    return new ImageResponse(
        (
            <div
                style={{
                    background: '#F7F5F3',
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '80px',
                    fontFamily: '"Instrument Serif"',
                    color: '#37322F',
                }}
            >
                <div style={{ display: 'flex', flexDirection: 'column', flex: 1, paddingRight: '40px' }}>
                    <div style={{ fontSize: 96, fontStyle: 'normal', letterSpacing: '-0.02em', lineHeight: 1.1 }}>
                        Pascal Tombere
                    </div>
                    <div style={{ fontSize: 40, marginTop: 30, color: 'rgba(55,50,47,0.7)', lineHeight: 1.2 }}>
                        Frontend Engineer crafting digital experiences at the intersection of design, technology, and user experience.
                    </div>
                </div>
                <div style={{ display: 'flex', width: 400, height: 400, borderRadius: 200, overflow: 'hidden', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}>
                    <img
                        src={imageSrc}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                </div>
            </div>
        ),
        {
            ...size,
            fonts: [
                {
                    name: 'Instrument Serif',
                    data: fontData,
                    style: 'normal',
                },
            ],
        }
    )
}
