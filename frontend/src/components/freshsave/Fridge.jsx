import React, { useState } from 'react';
import { Search } from 'lucide-react';
import ItemRow from './ItemRow';
import AddItemForm from './AddItemForm';
import { useTranslation } from '../../i18n/LanguageContext';

const Fridge = ({ items, onAdd, onUse, onDiscard, onDelete }) => {
  const { t } = useTranslation();
  const [query, setQuery] = useState('');
  const filtered = items.filter((i) => i.name.toLowerCase().includes(query.toLowerCase()));

  return (
    <section className="px-6 mt-6 max-w-6xl mx-auto pb-12">
      <div className="grid lg:grid-cols-[1fr_360px] gap-6">
        <div>
          <div className="relative mb-4">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-emerald-300/60" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('searchItems')}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-emerald-950/40 border border-emerald-800/40 text-emerald-50 placeholder:text-emerald-200/30 focus:outline-none focus:border-emerald-500/60 focus:ring-2 focus:ring-emerald-500/20 transition-all"
            />
          </div>

          <div className="space-y-2 max-h-[60vh] overflow-y-auto pr-1 scrollbar-thin">
            {filtered.length === 0 && (
              <div className="text-center py-12 text-emerald-200/50 text-sm">{t('noItemsFound')}</div>
            )}
            {filtered.map((item) => (
              <ItemRow key={item.id} item={item} onUse={onUse} onDiscard={onDiscard} onDelete={onDelete} />
            ))}
          </div>
        </div>

        <AddItemForm onAdd={onAdd} />
      </div>
    </section>
  );
};

export default Fridge;
