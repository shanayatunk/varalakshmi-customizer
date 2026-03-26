export const initialState = {
  size: '21', // Pre-selected for 21-inch pilot
  body: null,
  face: null,
  crown: null,
};

// Check if target is compatible with the new source selection
export const checkCompatibility = (rules, sourceId, sourceType, targetId, targetType) => {
  if (!targetId) return true;
  
  const applicableRule = rules.find(
    r => r.source_type === sourceType && 
         r.source_id === sourceId && 
         r.target_type === targetType
  );
  
  if (!applicableRule) return true; // No rules mean compatible
  
  if (applicableRule.disallowed_ids && applicableRule.disallowed_ids.includes(targetId)) {
    return false;
  }
  
  if (applicableRule.allowed_ids && applicableRule.allowed_ids.length > 0) {
    if (!applicableRule.allowed_ids.includes(targetId)) return false;
  }
  
  return true;
};

export const configuratorReducer = (state, action) => {
  switch (action.type) {
    case 'SET_SIZE':
      return {
        ...state,
        size: action.payload,
        body: null,
        face: null,
        crown: null, // cascade: clear all
      };
      
    case 'SET_BODY':
      return {
        ...state,
        body: action.payload,
        face: null,  // cascade: clear face
        crown: null, // cascade: clear crown
      };
      
    case 'SET_FACE': {
      const faceId = action.payload?.id;
      const currentCrownId = state.crown?.id;
      
      let newCrown = state.crown;
      
      // Check if current crown is compatible with new face
      if (faceId && currentCrownId) {
        const isCompatible = checkCompatibility(
          action.rules, // pass rules in payload
          faceId, 
          'face',
          currentCrownId,
          'crown'
        );
        
        if (!isCompatible) {
          newCrown = null; // cascade: clear ONLY if incompatible
        }
      }
      
      return {
        ...state,
        face: action.payload,
        crown: newCrown
      };
    }
      
    case 'SET_CROWN':
      return {
        ...state,
        crown: action.payload,
      };
      
    case 'RESET':
      return initialState;
      
    default:
      return state;
  }
};
