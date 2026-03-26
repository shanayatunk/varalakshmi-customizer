import React from 'react';
import { checkCompatibility } from '../store/configuratorReducer';

const Configurator = ({ state, dispatch, data, rules }) => {
  
  const handleSelect = (item, type) => {
    // If it's already selected, maybe unselect? (Not spec'd, so skip)
    if (state[type]?.id === item.id) return;
    
    // Size check (though pilot only has 1 size)
    if (type === 'size') {
      if (window.confirm("Changing size will reset your current design. Continue?")) {
        dispatch({ type: 'SET_SIZE', payload: item.id });
      }
      return;
    }
    
    dispatch({ type: `SET_${type.toUpperCase()}`, payload: item, rules });
  };

  const renderSection = (title, type) => {
    const items = data[type] || [];
    
    return (
      <div className="section" key={type}>
        <h2 className="section-title">{title}</h2>
        <div className="grid-options">
          {items.map(item => {
            const isActive = state[type]?.id === item.id;
            
            // Local compatibility check for UI disabled state
            let isDisabled = false;
            if (type === 'crown' && state.face) {
               isDisabled = !checkCompatibility(rules, state.face.id, 'face', item.id, 'crown');
            }
            if (type === 'face' && state.crown) {
               // Technically cascade rules say face selection CLEARS incompatible crowns. 
               // So faces are never disabled by crowns, crowns are just cleared.
            }

            return (
              <div 
                key={item.id}
                className={`option-card ${isActive ? 'active' : ''} ${isDisabled ? 'disabled' : ''}`}
                onClick={() => !isDisabled && handleSelect(item, type)}
              >
                <img className="option-img" src={item.preview_asset_url} alt={item.title} />
                <span className="option-title">{item.title}</span>
                <span className="option-price">₹{item.price}</span>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="configurator-pane">
      <div className="config-header">
        <h1>Varalakshmi Studio</h1>
        <div className="size-badge">21" Pilot</div>
      </div>
      
      <div className="config-body">
        {renderSection("1. Select Body", "body")}
        {/* Only show next sections if body is selected */}
        {state.body && renderSection("2. Select Face", "face")}
        {state.body && renderSection("3. Select Crown", "crown")}
      </div>
    </div>
  );
};

export default Configurator;
