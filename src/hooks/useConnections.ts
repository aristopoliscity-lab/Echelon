import { useState, useEffect } from 'react';
import { 
  collection, 
  query, 
  where, 
  onSnapshot, 
  addDoc, 
  updateDoc, 
  doc, 
  deleteDoc,
  setDoc
} from 'firebase/firestore';
import { db, auth } from '../firebase';
import { useAuth } from './useAuth';
import { handleFirestoreError, OperationType } from '../lib/utils';

export interface Connection {
  id: string;
  type: 'slack' | 'salesforce' | 'jira' | 'github';
  status: 'connected' | 'disconnected' | 'error';
  lastSync?: string;
  accountName?: string;
  uid: string;
}

export function useConnections() {
  const { user } = useAuth();
  const [connections, setConnections] = useState<Connection[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setConnections([]);
      setLoading(false);
      return;
    }

    const q = query(collection(db, 'connections'), where('uid', '==', user.uid));
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const connectionData: Connection[] = [];
      snapshot.forEach((doc) => {
        connectionData.push({ id: doc.id, ...doc.data() } as Connection);
      });
      setConnections(connectionData);
      setLoading(false);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'connections');
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user]);

  const addConnection = async (connection: Omit<Connection, 'id' | 'uid'>) => {
    if (!user) return;
    try {
      const docRef = await addDoc(collection(db, 'connections'), {
        ...connection,
        uid: user.uid,
        lastSync: new Date().toISOString()
      });
      return docRef.id;
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'connections');
    }
  };

  const updateConnectionStatus = async (id: string, status: Connection['status']) => {
    try {
      const docRef = doc(db, 'connections', id);
      await updateDoc(docRef, {
        status,
        lastSync: new Date().toISOString()
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `connections/${id}`);
    }
  };

  const removeConnection = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'connections', id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `connections/${id}`);
    }
  };

  return { connections, loading, addConnection, updateConnectionStatus, removeConnection };
}
