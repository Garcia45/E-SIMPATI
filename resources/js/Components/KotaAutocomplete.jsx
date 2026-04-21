import { useState, useRef, useEffect } from 'react';
import kotaKabupatenIndonesia from '@/data/kotaKabupaten';

export default function KotaAutocomplete({ value, onChange, error, placeholder = "Ketik nama kota/kabupaten..." }) {
    const [query, setQuery] = useState(value || '');
    const [isOpen, setIsOpen] = useState(false);
    const [filteredOptions, setFilteredOptions] = useState([]);
    const [highlightedIndex, setHighlightedIndex] = useState(0);
    const inputRef = useRef(null);
    const listRef = useRef(null);

    useEffect(() => {
        setQuery(value || '');
    }, [value]);

    useEffect(() => {
        if (query.length >= 2) {
            const filtered = kotaKabupatenIndonesia.filter(kota =>
                kota.toLowerCase().includes(query.toLowerCase())
            ).slice(0, 10);
            setFilteredOptions(filtered);
            setIsOpen(filtered.length > 0);
            setHighlightedIndex(0);
        } else {
            setFilteredOptions([]);
            setIsOpen(false);
        }
    }, [query]);

    const handleInputChange = (e) => {
        const newValue = e.target.value;
        // Tolak jika mengandung angka
        if (/\d/.test(newValue)) {
            return; // Tidak update jika ada angka
        }
        setQuery(newValue);
        onChange(newValue);
    };

    const handleSelect = (kota) => {
        setQuery(kota);
        onChange(kota);
        setIsOpen(false);
        inputRef.current?.blur();
    };

    const handleKeyDown = (e) => {
        if (!isOpen) return;

        switch (e.key) {
            case 'ArrowDown':
                e.preventDefault();
                setHighlightedIndex(prev => 
                    prev < filteredOptions.length - 1 ? prev + 1 : prev
                );
                break;
            case 'ArrowUp':
                e.preventDefault();
                setHighlightedIndex(prev => prev > 0 ? prev - 1 : 0);
                break;
            case 'Enter':
                e.preventDefault();
                if (filteredOptions[highlightedIndex]) {
                    handleSelect(filteredOptions[highlightedIndex]);
                }
                break;
            case 'Escape':
                setIsOpen(false);
                break;
        }
    };

    const handleBlur = () => {
        setTimeout(() => setIsOpen(false), 200);
    };

    useEffect(() => {
        if (listRef.current && highlightedIndex >= 0) {
            const highlightedElement = listRef.current.children[highlightedIndex];
            if (highlightedElement) {
                highlightedElement.scrollIntoView({ block: 'nearest' });
            }
        }
    }, [highlightedIndex]);

    return (
        <div className="relative">
            <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                </div>
                <input
                    ref={inputRef}
                    type="text"
                    value={query}
                    onChange={handleInputChange}
                    onKeyDown={handleKeyDown}
                    onFocus={() => query.length >= 2 && filteredOptions.length > 0 && setIsOpen(true)}
                    onBlur={handleBlur}
                    className={`w-full border ${error ? 'border-red-300' : 'border-gray-300'} rounded-lg pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-400 transition-all`}
                    placeholder={placeholder}
                    autoComplete="off"
                />
                {query && (
                    <button
                        type="button"
                        onClick={() => {
                            setQuery('');
                            onChange('');
                            inputRef.current?.focus();
                        }}
                        className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                )}
            </div>

            {isOpen && (
                <ul
                    ref={listRef}
                    className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-auto"
                >
                    {filteredOptions.map((kota, index) => (
                        <li
                            key={kota}
                            onClick={() => handleSelect(kota)}
                            className={`px-4 py-2.5 cursor-pointer text-sm flex items-center gap-2 ${
                                index === highlightedIndex
                                    ? 'bg-green-50 text-green-700'
                                    : 'hover:bg-gray-50 text-gray-700'
                            }`}
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className={`h-4 w-4 ${index === highlightedIndex ? 'text-green-500' : 'text-gray-400'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            </svg>
                            <span>
                                {kota.split(new RegExp(`(${query})`, 'gi')).map((part, i) => (
                                    part.toLowerCase() === query.toLowerCase() ? (
                                        <strong key={i} className="font-semibold">{part}</strong>
                                    ) : (
                                        <span key={i}>{part}</span>
                                    )
                                ))}
                            </span>
                        </li>
                    ))}
                </ul>
            )}

            {query.length >= 2 && filteredOptions.length === 0 && isOpen && (
                <div className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg p-4 text-sm text-gray-500 text-center">
                    Tidak ditemukan kota/kabupaten "{query}"
                </div>
            )}
        </div>
    );
}
