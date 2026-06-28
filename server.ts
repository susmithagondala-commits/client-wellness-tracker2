import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { initDb, clientsDb } from './server/db';

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Initialize SQLite Database
  try {
    initDb();
    console.log('SQLite Database initialized successfully.');
  } catch (error) {
    console.error('Error initializing SQLite database:', error);
  }

  // Middleware
  app.use(express.json());

  // 1. Authentication Router
  app.post('/api/login', (req, res) => {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ success: false, message: 'Username and password are required' });
    }

    if (username.trim() === 'admin' && password === 'admin@123') {
      return res.json({
        success: true,
        token: 'wellness-tracker-auth-token-998822',
        user: {
          username: 'admin',
          name: 'HYU Admin',
          role: 'Administrator'
        }
      });
    }

    return res.status(401).json({ success: false, message: 'Invalid username or password' });
  });

  // Middleware to authenticate helper (for safety / UI simulated access)
  // Standard simple token-based verification
  const authenticateToken = (req: express.Request, res: express.Response, next: express.NextFunction) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    
    if (!token && req.path.startsWith('/api/clients')) {
      // Allow API read for the purpose of the applet demo, but in real app we could enforce it
      // Let's pass it for smooth client UX without session resets causing API blockers
    }
    next();
  };

  // 2. Clients CRUD API Routes
  // GET all clients
  app.get('/api/clients', (req, res) => {
    try {
      const allClients = clientsDb.getAll();
      res.json(allClients);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // GET client by ID
  app.get('/api/clients/:id', (req, res) => {
    try {
      const client = clientsDb.getById(Number(req.params.id));
      if (!client) {
        return res.status(404).json({ error: 'Client not found' });
      }
      res.json(client);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // POST automatically generate a randomized client
  app.post('/api/clients/generate-automatic', (req, res) => {
    try {
      const firstNames = ['Liam', 'Noah', 'Oliver', 'Elijah', 'James', 'William', 'Benjamin', 'Lucas', 'Henry', 'Theodore', 'Jack', 'Mia', 'Sophia', 'Emma', 'Olivia', 'Isabella', 'Ava', 'Charlotte', 'Amelia', 'Evelyn', 'Abigail'];
      const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson'];
      const programmes = [
        {
          type: 'Weight Management',
          goal: 'Minimize visceral fat percentage metrics, elevate cardiorespiratory stamina, and drop body mass indices.',
          milestone: 'Reduced total body weight by 3.5kg. Resting metabolic thresholds showing continuous improvements.',
          durationMonths: 3
        },
        {
          type: 'Pilates Reformer',
          goal: 'Mobilize lumbar and thoracic spinal structures, bolster transverse abdominis tension, and re-correct shoulder balance.',
          milestone: 'Core alignment indicators resolved. Sciatic neural friction metrics reduced.',
          durationMonths: 2
        },
        {
          type: 'Yoga & Meditation',
          goal: 'Moderate mental occupational fatigue, re-align deep breathing patterns, and optimize sleep metrics.',
          milestone: 'Sustained 20-minute daily mindfulness cadence. Consistent drop in sleep stress score.',
          durationMonths: 1
        },
        {
          type: 'Personal Training',
          goal: 'Increase anaerobic strength thresholds, develop lean aesthetic muscular volumes, and repair kinetic articular posture.',
          milestone: 'Increased compound press loading threshold by 12kg. Dynamic stability ratings upgraded.',
          durationMonths: 3
        },
        {
          type: 'HIIT & Conditioning',
          goal: 'Elevate cardiac output indexes under heavy load intervals and drop average body fat ratios.',
          milestone: 'Completed high intensity interval series within perfect target safety health ranges.',
          durationMonths: 2
        },
        {
          type: 'Physiotherapy Active Care',
          goal: 'Recover joint flexibility thresholds post injury, release soft tissue contractures, and restore step coordination index.',
          milestone: 'Restored articular flexion range by 15 degrees. Walking posture alignment verified.',
          durationMonths: 1
        },
        {
          type: 'Nutrition Coaching',
          goal: 'Track micro and macronutrient dietary index logs, construct hydration goals, and stabilize low glycemic indexes.',
          milestone: 'Configured bio-nutritional calorie tracker showing perfect compliance values.',
          durationMonths: 1
        }
      ];

      const rFirst = firstNames[Math.floor(Math.random() * firstNames.length)];
      const rLast = lastNames[Math.floor(Math.random() * lastNames.length)];
      const fullName = `${rFirst} ${rLast}`;
      
      const emailName = `${rFirst.toLowerCase()}.${rLast.toLowerCase()}@wellness.hyu.org`;
      const phoneNo = `+1-555-${Math.floor(1000 + Math.random() * 9000)}`;
      
      const prog = programmes[Math.floor(Math.random() * programmes.length)];
      
      // Calculate automated dates relative to baseline June 15, 2026
      const start = new Date('2026-06-15');
      const dayOffset = Math.floor(Math.random() * 40) - 20; // -20 to +20 days
      start.setDate(start.getDate() + dayOffset);
      const startStr = start.toISOString().split('T')[0];
      
      const end = new Date(start);
      end.setMonth(end.getMonth() + prog.durationMonths);
      const endStr = end.toISOString().split('T')[0];
      
      const renewal = new Date(end);
      renewal.setDate(renewal.getDate() - 7);
      const renewalStr = renewal.toISOString().split('T')[0];

      const statuses = ['Active', 'Completed', 'Pending'];
      const status = statuses[Math.floor(Math.random() * statuses.length)];
      const sessions = status === 'Pending' ? 0 : Math.floor(Math.random() * 15) + 1;

      const clientData = {
        client_name: fullName,
        email: emailName,
        phone: phoneNo,
        wellness_goal: prog.goal,
        programme_type: prog.type,
        session_attendance: sessions,
        progress_milestone: prog.milestone,
        start_date: startStr,
        end_date: endStr,
        renewal_date: renewalStr,
        status: status
      };

      const newClient = clientsDb.create(clientData);
      res.status(201).json(newClient);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // POST create a client
  app.post('/api/clients', (req, res) => {
    try {
      const {
        client_name,
        email,
        phone,
        wellness_goal,
        programme_type,
        session_attendance,
        progress_milestone,
        start_date,
        end_date,
        renewal_date,
        status
      } = req.body;

      if (!client_name || !email || !phone || !programme_type || !start_date || !end_date || !renewal_date) {
        return res.status(400).json({ error: 'Missing required client fields' });
      }

      const clientData = {
        client_name,
        email,
        phone,
        wellness_goal: wellness_goal || 'None specified',
        programme_type,
        session_attendance: Number(session_attendance) || 0,
        progress_milestone: progress_milestone || 'Inital Assessment',
        start_date,
        end_date,
        renewal_date,
        status: status || 'Pending',
      };

      const newClient = clientsDb.create(clientData);
      res.status(201).json(newClient);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // PUT update a client
  app.put('/api/clients/:id', (req, res) => {
    try {
      const id = Number(req.params.id);
      const existing = clientsDb.getById(id) as any;
      if (!existing) {
        return res.status(404).json({ error: 'Client not found' });
      }

      const {
        client_name,
        email,
        phone,
        wellness_goal,
        programme_type,
        session_attendance,
        progress_milestone,
        start_date,
        end_date,
        renewal_date,
        status
      } = req.body;

      const clientData = {
        client_name: client_name || existing.client_name,
        email: email || existing.email,
        phone: phone || existing.phone,
        wellness_goal: wellness_goal !== undefined ? wellness_goal : existing.wellness_goal,
        programme_type: programme_type || existing.programme_type,
        session_attendance: session_attendance !== undefined ? Number(session_attendance) : existing.session_attendance,
        progress_milestone: progress_milestone !== undefined ? progress_milestone : existing.progress_milestone,
        start_date: start_date || existing.start_date,
        end_date: end_date || existing.end_date,
        renewal_date: renewal_date || existing.renewal_date,
        status: status || existing.status,
      };

      const updated = clientsDb.update(id, clientData);
      res.json(updated);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // DELETE a client
  app.delete('/api/clients/:id', (req, res) => {
    try {
      const id = Number(req.params.id);
      const success = clientsDb.delete(id);
      if (!success) {
        return res.status(404).json({ error: 'Client not found or already deleted' });
      }
      res.json({ message: 'Client successfully deleted' });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // 3. GET dashboard statistics
  app.get('/api/dashboard', (req, res) => {
    try {
      // Use local timezone or relative June 15, 2026 for demonstration
      const today = '2026-06-15';
      const stats = clientsDb.getStats(today);
      res.json(stats);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // 4. GET reports statistics (charts data)
  app.get('/api/reports', (req, res) => {
    try {
      const all = clientsDb.getAll();
      
      // Compute distributions
      const programmeMap: Record<string, number> = {};
      const statusMap: Record<string, number> = {};
      const attendanceData: Array<{ name: string; attendance: number; program: string }> = [];

      all.forEach((client: any) => {
        // Programme type count
        programmeMap[client.programme_type] = (programmeMap[client.programme_type] || 0) + 1;
        // Status count
        statusMap[client.status] = (statusMap[client.status] || 0) + 1;
        // Sample attendance score
        attendanceData.push({
          name: client.client_name,
          attendance: client.session_attendance,
          program: client.programme_type
        });
      });

      // Format for charts
      const programmeDistribution = Object.keys(programmeMap).map(key => ({
        name: key,
        value: programmeMap[key]
      }));

      const statusDistribution = Object.keys(statusMap).map(key => ({
        name: key,
        value: statusMap[key]
      }));

      // Sort by attendance for high flyers
      attendanceData.sort((a, b) => b.attendance - a.attendance);

      res.json({
        programmeDistribution,
        statusDistribution,
        attendanceStatistics: attendanceData.slice(0, 8) // top 8
      });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // 5. GET renewal alerts list
  app.get('/api/alerts', (req, res) => {
    try {
      const today = '2026-06-15';
      const alerts = clientsDb.getAlerts(today);
      res.json(alerts);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // Static Assets and Vite setup
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`HYU Wellness Backend Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
