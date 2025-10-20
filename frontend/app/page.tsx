export default function Home() {
  const baseUrl = process.env.NEXT_PUBLIC_URL || 'http://localhost:3000';
  
  return (
    <html>
      <head>
        <meta property="fc:frame" content="vNext" />
        <meta property="fc:frame:image" content={`${baseUrl}/api/og`} />
        <meta property="fc:frame:button:1" content="🚀 Start DCA" />
        <meta property="fc:frame:button:2" content="📊 View Stats" />
        <meta property="fc:frame:button:3" content="🤖 AI Settings" />
        <meta property="fc:frame:button:4" content="🔗 Delegation" />
        <meta property="fc:frame:post_url" content={`${baseUrl}/api/frame`} />
      </head>
      <body>
        <div className="min-h-screen bg-linear-to-br from-blue-500 to-purple-600 flex items-center justify-center">
          <div className="text-center text-white">
            <h1 className="text-4xl font-bold mb-4">AutoPilot</h1>
            <p className="text-xl mb-2">AI-powered DeFi execution on Monad</p>
            <p className="text-lg opacity-90">Share this URL in Warpcast to test the frame!</p>
          </div>
        </div>
      </body>
    </html>
  );
}