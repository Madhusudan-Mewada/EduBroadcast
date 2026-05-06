import apiClient from "./apiClient";

// Generate mock data representing 500 items to test performance
const generateMockData = () => {
  const subjects = ["Mathematics", "Physics", "Chemistry", "Biology", "English", "History", "Computer Science"];
  const statuses = ["pending", "approved", "rejected"];
  
  return Array.from({ length: 500 }, (_, i) => {
    const status = statuses[Math.floor(Math.random() * statuses.length)];
    const now = new Date();
    // Start time: between 2 days ago and 5 days in future
    const startTime = new Date(now.getTime() + (Math.random() * 7 - 2) * 24 * 60 * 60 * 1000);
    // End time: between 1 and 3 days after start time
    const endTime = new Date(startTime.getTime() + (Math.random() * 2 + 1) * 24 * 60 * 60 * 1000);
    
    return {
      id: i + 1,
      title: `Chapter ${Math.floor(i / 10) + 1}: ${subjects[i % subjects.length]} Overview`,
      subject: subjects[i % subjects.length],
      description: `This is a comprehensive overview of ${subjects[i % subjects.length]} chapter ${Math.floor(i / 10) + 1}.`,
      status: status,
      rejectionReason: status === "rejected" ? "Audio quality is poor, please re-record." : null,
      startTime: startTime.toISOString(),
      endTime: endTime.toISOString(),
      thumbnail: `https://picsum.photos/seed/${i}/400/225`,
    };
  });
};

// Singleton to persist mock data state during the session
let cachedMockData = null;

export const getContent = async () => {
  try {
    const res = await apiClient.get("/api/content");
    return res.data;
  } catch (err) {
    if (!cachedMockData) {
      cachedMockData = generateMockData();
    }
    return [...cachedMockData];
  }
};

export const getLiveContent = async () => {
  try {
    const res = await apiClient.get("/api/content/live");
    return res.data;
  } catch (err) {
    if (!cachedMockData) {
      cachedMockData = generateMockData();
    }
    const now = new Date();
    return cachedMockData.filter(item => 
      item.status === 'approved' && 
      new Date(item.startTime) <= now && 
      new Date(item.endTime) >= now
    );
  }
};

export const uploadContent = async (data) => {
  try {
    const res = await apiClient.post("/api/content", data);
    return res.data;
  } catch (err) {
    // Mock network delay
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    const newItem = {
      id: Date.now(),
      title: data.title,
      subject: data.subject,
      description: data.description,
      status: "pending",
      rejectionReason: null,
      startTime: data.startTime,
      endTime: data.endTime,
      thumbnail: `https://picsum.photos/seed/${Date.now()}/400/225`,
    };
    
    if (cachedMockData) {
      cachedMockData.unshift(newItem);
    } else {
      cachedMockData = [newItem, ...generateMockData()];
    }
    
    return newItem;
  }
};