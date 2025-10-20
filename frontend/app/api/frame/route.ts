import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { untrustedData } = body;
  const { buttonIndex, inputText } = untrustedData || {};

  const baseUrl = process.env.NEXT_PUBLIC_URL || 'http://localhost:3000';

  // Handle different button clicks
  switch (buttonIndex) {
    case 1:
      // Start DCA flow
      return NextResponse.json({
        type: 'frame',
        frame: {
          version: 'vNext',
          image: `${baseUrl}/api/og?state=dca`,
          buttons: [
            { label: '✅ Approve 10 MON', action: 'post' },
            { label: '⚙️ Custom Amount', action: 'post' },
            { label: '🔙 Back', action: 'post' }
          ],
          input: { text: 'Enter DCA amount (e.g., 10 MON weekly)' }
        }
      });

    case 2:
      // View Stats
      return NextResponse.json({
        type: 'frame',
        frame: {
          version: 'vNext',
          image: `${baseUrl}/api/og?state=stats`,
          buttons: [
            { label: '🔄 Refresh', action: 'post' },
            { label: '🔙 Back', action: 'post' }
          ]
        }
      });

    case 3:
      // AI Settings
      return NextResponse.json({
        type: 'frame',
        frame: {
          version: 'vNext',
          image: `${baseUrl}/api/og?state=ai`,
          buttons: [
            { label: '🎯 Aggressive', action: 'post' },
            { label: '🛡️ Conservative', action: 'post' },
            { label: '🔙 Back', action: 'post' }
          ],
          input: { text: 'Tell AI your goal...' }
        }
      });

    case 4:
      // Delegation Setup
      return NextResponse.json({
        type: 'frame',
        frame: {
          version: 'vNext',
          image: `${baseUrl}/api/og?state=delegation`,
          buttons: [
            { label: '👤 Create Delegation', action: 'post' },
            { label: '📜 View Permissions', action: 'post' },
            { label: '🔙 Back', action: 'post' }
          ]
        }
      });

    default:
      // Default frame
      return NextResponse.json({
        type: 'frame',
        frame: {
          version: 'vNext',
          image: `${baseUrl}/api/og`,
          buttons: [
            { label: '🚀 Start DCA', action: 'post' },
            { label: '📊 View Stats', action: 'post' },
            { label: '🤖 AI Settings', action: 'post' },
            { label: '🔗 Delegation', action: 'post' }
          ]
        }
      });
  }
}

// Optional: Handle GET requests for frame discovery
export async function GET() {
  const baseUrl = process.env.NEXT_PUBLIC_URL || 'http://localhost:3000';
  
  return NextResponse.json({
    type: 'frame',
    frame: {
      version: 'vNext',
      image: `${baseUrl}/api/og`,
      buttons: [
        { label: '🚀 Start DCA', action: 'post' },
        { label: '📊 View Stats', action: 'post' },
        { label: '🤖 AI Settings', action: 'post' },
        { label: '🔗 Delegation', action: 'post' }
      ]
    }
  });
}