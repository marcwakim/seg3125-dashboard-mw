import React, { useState } from 'react';
import { Container, Row, Col, Card, Button, Navbar, ButtonGroup } from 'react-bootstrap';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ScatterChart, Scatter, ZAxis } from 'recharts';

const consoleData = [
  { name: 'PS5', nameFr: 'PS5', units: 50, revenue: 25000 },
  { name: 'Xbox Series X', nameFr: 'Xbox Series X', units: 28, revenue: 14000 },
  { name: 'Switch 2', nameFr: 'Switch 2', units: 15, revenue: 6000 },
];

const gameData = [
  { name: 'God of War Ragnarok', score: 94, sales: 15 },
  { name: 'Spider-Man 2', score: 90, sales: 11 },
  { name: 'Helldivers 2', score: 82, sales: 8 },
  { name: 'Starfield', score: 83, sales: 13 },
  { name: 'Forza Horizon 6', score: 92, sales: 9 },
];

const text = {
  en: {
    title: "Global Console Sales & Reviews",
    syntheticNotice: "⚠️ Note: All data presented is synthetic and AI-generated for demonstration purposes.",
    chart1Title: "Hardware Performance",
    chart2Title: "Software Quality vs. Sales",
    metricToggle: "Active Metric:",
    units: "Units Sold (Millions)",
    revenue: "Gross Revenue (Millions $)",
    sales: "Copies Sold (Millions)",
    score: "Metacritic Score",
    langButton: "Français",
    context1: "Compare the market share of current-generation hardware.",
    context2: "Analyze the correlation between critical reception and commercial success."
  },
  fr: {
    title: "Ventes Mondiales de Consoles et Avis",
    syntheticNotice: "⚠️ Note : Toutes les données présentées sont synthétiques et générées par l'IA à des fins de démonstration.",
    chart1Title: "Performance du Matériel",
    chart2Title: "Qualité du Logiciel vs. Ventes",
    metricToggle: "Métrique Active :",
    units: "Unités Vendues (Millions)",
    revenue: "Revenus Bruts (Millions $)",
    sales: "Copies Vendues (Millions)",
    score: "Score Metacritic",
    langButton: "English",
    context1: "Comparez la part de marché du matériel de la génération actuelle.",
    context2: "Analysez la corrélation entre la réception critique et le succès commercial."
  }
};

export default function App() {
  const [lang, setLang] = useState('en');
  const [metric, setMetric] = useState('units');

  const t = text[lang];

  const toggleLang = () => setLang(lang === 'en' ? 'fr' : 'en');
  const toggleMetric = (newMetric) => setMetric(newMetric);

  return (
    <div style={{ backgroundColor: '#0f172a', color: '#f8fafc', minHeight: '100vh', fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif" }}>
      
      <Navbar bg="dark" variant="dark" className="p-3 mb-4 shadow-sm">
        <Container fluid className="d-flex justify-content-between align-items-center">
          <Navbar.Brand className="fw-bold fs-4">{t.title}</Navbar.Brand>
          <Button variant="outline-info" onClick={toggleLang}>{t.langButton}</Button>
        </Container>
      </Navbar>

      <Container>
        <div className="alert alert-warning text-center border-0 shadow-sm mb-4" style={{ backgroundColor: '#475569', color: '#f8fafc' }}>
          <strong>{t.syntheticNotice}</strong>
        </div>

        <Card className="mb-4 shadow-sm border-0" style={{ backgroundColor: '#1e293b' }}>
          <Card.Body className="d-flex justify-content-between align-items-center">
            <h5 className="mb-0" style={{ color: '#94a3b8' }}>{t.metricToggle}</h5>
            <ButtonGroup>
              <Button 
                variant={metric === 'units' ? 'info' : 'outline-info'} 
                onClick={() => toggleMetric('units')}
              >
                {t.units}
              </Button>
              <Button 
                variant={metric === 'revenue' ? 'info' : 'outline-info'} 
                onClick={() => toggleMetric('revenue')}
              >
                {t.revenue}
              </Button>
            </ButtonGroup>
          </Card.Body>
        </Card>

        <Row>
          <Col lg={6} className="mb-4">
            <Card className="h-100 shadow-sm border-0" style={{ backgroundColor: '#1e293b' }}>
              <Card.Body>
                <Card.Title className="text-info fw-bold fs-4 mb-2">{t.chart1Title}</Card.Title>
                <Card.Subtitle className="mb-4" style={{ color: '#94a3b8' }}>{t.context1}</Card.Subtitle>
                
                <div style={{ width: '100%', height: 350 }}>
                  <ResponsiveContainer>
                    <BarChart data={consoleData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                      <XAxis dataKey={lang === 'en' ? 'name' : 'nameFr'} stroke="#cbd5e1" />
                      <YAxis stroke="#cbd5e1" />
                      <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#f8fafc' }} />
                      <Legend wrapperStyle={{ paddingTop: '10px' }} />
                      <Bar 
                        dataKey={metric} 
                        name={metric === 'units' ? t.units : t.revenue} 
                        fill="#3b82f6" 
                        radius={[4, 4, 0, 0]} 
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </Card.Body>
            </Card>
          </Col>

          <Col lg={6} className="mb-4">
            <Card className="h-100 shadow-sm border-0" style={{ backgroundColor: '#1e293b' }}>
              <Card.Body>
                <Card.Title className="text-info fw-bold fs-4 mb-2">{t.chart2Title}</Card.Title>
                <Card.Subtitle className="mb-4" style={{ color: '#94a3b8' }}>{t.context2}</Card.Subtitle>

                <div style={{ width: '100%', height: 350 }}>
                  <ResponsiveContainer>
                    <ScatterChart margin={{ top: 20, right: 30, left: 35, bottom: 20 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                      <XAxis type="number" dataKey="score" name={t.score} domain={[70, 100]} stroke="#cbd5e1" label={{ value: t.score, position: 'insideBottom', offset: -10, fill: '#cbd5e1' }} />
                      <YAxis type="number" dataKey="sales" name={t.sales} stroke="#cbd5e1" label={{ value: t.sales, angle: -90, position: 'insideLeft', fill: '#cbd5e1' }} />
                      <ZAxis type="category" dataKey="name" name="Game" />
                      <Tooltip cursor={{ strokeDasharray: '3 3' }} contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#f8fafc' }} />
                      <Legend wrapperStyle={{ paddingTop: '20px' }} />
                      <Scatter name="Games" data={gameData} fill="#10b981" />
                    </ScatterChart>
                  </ResponsiveContainer>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}