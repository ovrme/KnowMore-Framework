export async function getServerSideProps() {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
    
    const [contentRes, destinationsRes, activitiesRes, partnersRes] = await Promise.all([
      fetch(`${baseUrl}/api/content`),
      fetch(`${baseUrl}/api/destinations`),
      fetch(`${baseUrl}/api/activities`),
      fetch(`${baseUrl}/api/partners`)
    ]);

    const allContent = await contentRes.json();
    const destinations = await destinationsRes.json();
    const activities = await activitiesRes.json();
    const partners = await partnersRes.json();

    // Organize content by section - FIXED
    const content = {};
    if (Array.isArray(allContent)) {
      allContent.forEach(item => {
        content[item.section] = item;
      });
    }

    return {
      props: {
        content,
        destinations: Array.isArray(destinations) ? destinations : [],
        activities: Array.isArray(activities) ? activities : [],
        partners: Array.isArray(partners) ? partners : []
      }
    };
  } catch (error) {
    console.error('Error fetching data:', error);
    return {
      props: {
        content: {},
        destinations: [],
        activities: [],
        partners: []
      }
    };
  }
}