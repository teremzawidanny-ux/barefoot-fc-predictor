import { Link } from 'react-router-dom';

export function ArchiveBanner() {
  return (
    <div className="bg-field border-b border-gold/40 px-4 py-3">
      <p className="font-body text-xs sm:text-sm text-muted-foreground text-center max-w-4xl mx-auto">
        Archived World Cup Predictor. This staging copy uses a device-only fixture of the public match schedule.
        It does not read or write production records.{' '}
        <Link to="/" className="text-gold underline underline-offset-2">
          Back to Barefoot Football Collective
        </Link>
      </p>
    </div>
  );
}
