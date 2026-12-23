export function getStatusCelebration(previousStatus, response) {
    if (!response?.success || !previousStatus) return null;
  
    const application = response.data;
  
    if (!application || application.status === previousStatus) {
      return null;
    }
  
    if (application.status === "Interview") {
      return {
        kind: "interview",
        title: "Congratulations!",
        message: `You've reached the interview stage at ${application.company}. All the best for the next round!`,
        buttonText: "Thank you!",
      };
    }
  
    if (application.status === "Offered") {
      return {
        kind: "offer",
        title: "Congratulations!",
        message: `You've received a job offer from ${application.company}. Your hard work paid off!`,
        buttonText: "Celebrate!",
      };
    }
  
    return null;
  }