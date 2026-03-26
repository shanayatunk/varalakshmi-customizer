import React from 'react';

const PreviewArea = ({ state, data }) => {
  const getSelected = (type) => data[type]?.find(i => i.id === state[type]?.id);

  const body = getSelected('body');
  const face = getSelected('face');
  const crown = getSelected('crown');

  // Helper function to render a layer using anchor_x, anchor_y, and scale_ratio
  const renderLayer = (item, layerClass) => {
    if (!item) return null;
    return (
      <img 
        src={item.preview_asset_url} 
        className={`layer ${layerClass}`} 
        alt={item.title} 
        style={{
          position: 'absolute',
          left: item.anchor_x,
          top: item.anchor_y,
          transform: `translate(-50%, -50%) scale(${item.scale_ratio})`,
          transition: 'all 0.3s ease'
        }}
      />
    );
  };

  return (
    <div className="preview-pane">
      <div className="preview-container">
        {!body && <div className="placeholder-text">Select a Body to start</div>}
        
        {renderLayer(body, 'body-layer')}
        {renderLayer(face, 'face-layer')}
        {renderLayer(crown, 'crown-layer')}
      </div>
    </div>
  );
};

export default PreviewArea;
