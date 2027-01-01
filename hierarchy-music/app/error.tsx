"use client";
export default function ErrorPage({ reset }: { reset: () => void }) { return <div className="wrap page empty" role="alert"><h1>Something did not load.</h1><p>Your connection or our service may have dropped for a moment.</p><button className="button" onClick={reset}>Try again</button></div>; }
