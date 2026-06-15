// src/services/interaction.service.ts

export const interactionService = {
  createInteraction: async (data: any, userId: number) => {
    // This is the function the controller will call
    // For now, we return a mock success object
    return { 
      id: Math.floor(Math.random() * 1000), 
      ...data, 
      createdBy: userId 
    };
  }
};