import { useState } from 'react';

interface SearchFormProps {
  initialQuery: string;
  onSubmit: (query: string) => void;
}

export function SearchForm({ initialQuery, onSubmit }: SearchFormProps) {
  const [draft, setDraft] = useState(initialQuery);

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit(draft.trim() || 'react');
      }}
      className="search-form"
    >
      <label htmlFor="search">Repository search</label>
      <div>
        <input id="search" value={draft} onChange={(event) => setDraft(event.target.value)} />
        <button type="submit">Search</button>
      </div>
    </form>
  );
}
