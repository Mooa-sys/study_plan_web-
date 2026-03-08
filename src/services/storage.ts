import { LocalStorageData } from '@/types';

class ProgressService {
  private readonly STORAGE_KEY = 'ai-fullstack-roadmap-progress';
  
  saveProgress(data: LocalStorageData): void {
    const encrypted = this.encryptData(data);
    localStorage.setItem(this.STORAGE_KEY, encrypted);
  }
  
  loadProgress(): LocalStorageData | null {
    const encrypted = localStorage.getItem(this.STORAGE_KEY);
    if (!encrypted) return null;
    
    try {
      const data = this.decryptData(encrypted);
      return this.reviveDates(data) as LocalStorageData;
    } catch (error) {
      console.error('Failed to load progress:', error);
      return null;
    }
  }
  
  private encryptData(data: LocalStorageData): string {
    // Simple base64 encoding as per TAD
    return btoa(JSON.stringify(data));
  }
  
  private decryptData(encrypted: string): LocalStorageData {
    return JSON.parse(atob(encrypted));
  }

  // Helper to convert date strings back to Date objects
  private reviveDates(data: unknown): unknown {
    if (typeof data === 'string') {
      // Simple ISO date regex check
      if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}.*Z$/.test(data)) {
        return new Date(data);
      }
      return data;
    }
    
    if (data === null || data === undefined) {
      return data;
    }
    
    if (Array.isArray(data)) {
      return data.map(item => this.reviveDates(item));
    }
    
    if (typeof data === 'object') {
      const result: Record<string, unknown> = {};
      const obj = data as Record<string, unknown>;
      for (const key in obj) {
        if (Object.prototype.hasOwnProperty.call(obj, key)) {
          result[key] = this.reviveDates(obj[key]);
        }
      }
      return result;
    }
    
    return data;
  }
}

export const progressService = new ProgressService();
