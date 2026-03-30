import { useState, useEffect } from 'react';
import { 
  collection, 
  query, 
  orderBy, 
  onSnapshot, 
  addDoc, 
  updateDoc, 
  doc, 
  deleteDoc,
  Timestamp,
  where
} from 'firebase/firestore';
import { db, auth } from '../firebase';
import { useAuth } from './useAuth';
import { handleFirestoreError, OperationType } from '../lib/utils';

// Types matching firebase-blueprint.json
export interface Insight {
  id: string;
  title: string;
  content: string;
  category: 'Velocity' | 'Sentiment' | 'Efficiency' | 'Risk';
  impact: 'High' | 'Medium' | 'Low';
  timestamp: string;
  authorUid: string;
}

export interface Decision {
  id: string;
  title: string;
  description?: string;
  status: 'Pending' | 'In Progress' | 'Completed' | 'Archived';
  priority: 'Critical' | 'High' | 'Medium' | 'Low';
  ownerUid?: string;
  createdAt: string;
  updatedAt?: string;
  type?: string;
  impact?: 'High' | 'Medium' | 'Low';
  roi?: string;
  confidence?: number;
}

export function useFirestoreData() {
  const { user } = useAuth();
  const [insights, setInsights] = useState<Insight[]>([]);
  const [decisions, setDecisions] = useState<Decision[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    // Sync Insights
    const insightsQuery = query(collection(db, 'insights'), orderBy('timestamp', 'desc'));
    const unsubInsights = onSnapshot(insightsQuery, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Insight));
      setInsights(data);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'insights');
    });

    // Sync Decisions
    const decisionsQuery = query(collection(db, 'decisions'), orderBy('createdAt', 'desc'));
    const unsubDecisions = onSnapshot(decisionsQuery, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Decision));
      setDecisions(data);
      setLoading(false);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'decisions');
      setLoading(false);
    });

    return () => {
      unsubInsights();
      unsubDecisions();
    };
  }, [user]);

  const addInsight = async (insight: Omit<Insight, 'id' | 'authorUid' | 'timestamp'>) => {
    if (!user) return;
    try {
      await addDoc(collection(db, 'insights'), {
        ...insight,
        authorUid: user.uid,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'insights');
    }
  };

  const addDecision = async (decision: Omit<Decision, 'id' | 'createdAt' | 'updatedAt'>) => {
    if (!user) return;
    try {
      await addDoc(collection(db, 'decisions'), {
        ...decision,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'decisions');
    }
  };

  const updateDecisionStatus = async (id: string, status: Decision['status']) => {
    try {
      const decisionRef = doc(db, 'decisions', id);
      await updateDoc(decisionRef, {
        status,
        updatedAt: new Date().toISOString()
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `decisions/${id}`);
    }
  };

  const seedData = async () => {
    if (!user || user.role !== 'admin') return;
    
    const initialInsights: Omit<Insight, 'id' | 'authorUid' | 'timestamp'>[] = [
      { 
        title: "Velocity Spike: Team Delta", 
        content: "Output increased by 22% following the integration of Phase 4 modules.",
        category: "Velocity",
        impact: "High"
      },
      { 
        title: "Sentiment Shift: APAC Hub", 
        content: "Internal sentiment metrics indicate a pivot towards 'Cautious Optimization'.",
        category: "Sentiment",
        impact: "Medium"
      },
      { 
        title: "Resource Realignment", 
        content: "Compute clusters scaled by 15% to support predictive modeling for Q3.",
        category: "Efficiency",
        impact: "Low"
      }
    ];

    const initialDecisions: Omit<Decision, 'id' | 'createdAt' | 'updatedAt'>[] = [
      {
        title: "Promote Alex Rivera to Lead Architect",
        description: "AI analysis of peer feedback and commit history indicates Alex is currently performing at L6 levels while in an L5 role. Promotion will stabilize the 'Aether' project node.",
        status: "Pending",
        priority: "High",
        type: "Talent Optimization",
        impact: "High",
        roi: "22%",
        confidence: 98.4
      },
      {
        title: "Reassign Team 'Omega' to Core Infra",
        description: "Current team distribution shows a surplus in Frontend and a deficit in Core Infrastructure. Moving Team Omega will resolve the US-East-1 bottleneck detected 4h ago.",
        status: "Pending",
        priority: "Critical",
        type: "Resource Allocation",
        impact: "High",
        roi: "15%",
        confidence: 94.2
      },
      {
        title: "Execute Performance Bonus: Engineering Hub",
        description: "Engagement metrics for the Berlin office are trending slightly lower. A proactive performance reward cycle will mitigate attrition risk before the Q4 crunch.",
        status: "Pending",
        priority: "Medium",
        type: "Retention Strategy",
        impact: "Medium",
        roi: "8%",
        confidence: 88.7
      }
    ];

    try {
      for (const insight of initialInsights) {
        await addInsight(insight);
      }
      for (const decision of initialDecisions) {
        await addDecision(decision);
      }
      console.log("Data seeded successfully");
    } catch (error) {
      console.error("Seeding failed:", error);
    }
  };

  return { 
    insights, 
    decisions, 
    loading, 
    addInsight, 
    addDecision, 
    updateDecisionStatus,
    seedData
  };
}
