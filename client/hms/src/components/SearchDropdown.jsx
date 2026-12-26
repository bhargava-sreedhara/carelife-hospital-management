import { useState, useEffect, useRef, useImperativeHandle, forwardRef } from 'react';

const SearchDropdown = forwardRef(({ apiUrl, displayKey, label, onSelect,selWidth, dependentKey,dependentValue }, ref) => {
  const [records, setRecords] = useState([]);      
  const [searchTerm, setSearchTerm] = useState(''); 
  const [isOpen, setIsOpen] = useState(false);      
  const [selectedItem, setSelectedItem] = useState(null); 
  
  const [ loading,setLoading ] = useState(true);

  const dropdownRef = useRef(null);

  useEffect(() => {
    fetch(apiUrl) 
      .then((res) => res.json())
      .then((response) => {
        setLoading( false );
        if (response && Array.isArray(response.entitiesList)) {
          setRecords(response.entitiesList);
        } else if (Array.isArray(response)) {
          setRecords(response);
        }
      })
      .catch((err) => console.error(err));
  }, [apiUrl]);

  let filteredRecords = (Array.isArray(records) ? records : []).filter((item) =>
      (item[displayKey] && item[displayKey].toLowerCase().includes(searchTerm.toLowerCase())) && ((!dependentKey || !dependentValue) || ((dependentKey && dependentValue) && (item[dependentKey] && item[dependentKey] === dependentValue)))
  );

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // 🧹 Centralized reset function
  const handleClear = () => {
    setSearchTerm('');
    setSelectedItem(null);
    setIsOpen(false);
    if (onSelect) onSelect(null);
  };

  const setDefault = (loadObj) => {
    setSearchTerm(loadObj[displayKey]);
    setSelectedItem(loadObj);
  };

  // ⚡ EXPOSE RESET FUNCTION TO PARENT COMPONENT
  useImperativeHandle(ref, () => ({
    resetDropdown: () => {
      handleClear();
    },
    loadDefault: (loadObj)=>{
      setDefault(loadObj);
    } 
  }));

  const hasMinCharacters = searchTerm.trim().length >= 2;

  const getPlaceholder = () => {
    if( filteredRecords.length )
    {
      return `${label}: Type at least 2 characters...`;
    }
    else if( loading )
    {
      return '';
    }
    else if( label === "D.Name" )
    {
      return 'No doctors available...';
    }
    else if( label === "T.Name" )
    {
      return 'No treatments available...';
    }
    else
    {
      return 'No data available...';
    }
  };

  return (
    <div ref={dropdownRef} className="position-relative" style={{ width: {selWidth} }}>
            
      <div className="position-relative d-flex align-items-center">
        <input
          type="text"
          className="form-control"
          style={{ paddingRight: '35px' }} 
          placeholder= {getPlaceholder()}
          value={searchTerm}
          onChange={(e) => {
            const value = e.target.value;
            setSearchTerm(value);
            setIsOpen(value.trim().length >= 2);
            if (selectedItem) {
              setSelectedItem(null);
              if (onSelect) onSelect(null);
            }
          }}
          onFocus={() => { if (hasMinCharacters) setIsOpen(true); }}
        />
        {searchTerm && (
          <button
            type="button"
            className="btn-close position-absolute"
            style={{ right: '10px', width: '0.5em', height: '0.5em', zIndex: 5 }}
            onClick={handleClear}
          />
        )}
      </div>

      {isOpen && hasMinCharacters && filteredRecords.length > 0 && (
        <div 
          className="dropdown-menu show w-100 shadow mt-1 p-0" 
          style={{ maxHeight: '240px', overflowY: 'auto', contentVisibility: 'auto' }}
        >
          {filteredRecords.map((item) => (
            <div
              key={item._id}
              className="dropdown-item text-truncate py-2 px-3"
              style={{ cursor: 'pointer' }}
              onClick={() => {
                setSelectedItem(item);            
                setSearchTerm(item[displayKey]); 
                setIsOpen(false);
                if (onSelect) onSelect(item);
              }}
            >
              {item[displayKey]}
            </div>
          ))}
        </div>
      )}
    </div>
  );
});

export default SearchDropdown;
