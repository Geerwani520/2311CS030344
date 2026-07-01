export async function fetchNotifications() { 
    const response = await fetch(
        "http://4.224.186.213/evaluation-service/notifications"
    );
    
    if(!response.ok){
        throw new Error("Failed to fetch notifications");
    }

    return response.json();
}
