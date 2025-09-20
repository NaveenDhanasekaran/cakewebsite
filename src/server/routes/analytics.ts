import { Router } from 'express';
import { queries } from '../../database/index.js';

export const analyticsRoutes = Router();

// Log analytics event
analyticsRoutes.post('/event', (req, res) => {
  try {
    const { type, meta = {}, session_token, page_url } = req.body;
    
    if (!type) {
      return res.status(400).json({ error: 'Event type is required' });
    }
    
    queries.logEvent.run(
      null, // user_id (guest for now)
      session_token || 'anonymous',
      type,
      JSON.stringify(meta),
      page_url
    );
    
    res.json({ success: true });
  } catch (error) {
    console.error('Error logging analytics event:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Log user action
analyticsRoutes.post('/action', (req, res) => {
  try {
    const { action_type, meta = {}, session_token } = req.body;
    
    if (!action_type) {
      return res.status(400).json({ error: 'Action type is required' });
    }
    
    queries.logAction.run(
      null, // user_id (guest for now)
      session_token || 'anonymous',
      action_type,
      JSON.stringify(meta)
    );
    
    res.json({ success: true });
  } catch (error) {
    console.error('Error logging action:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});