/**
 * Commercetools Connect Connector
 * Short description of the connector
 */

export const handler = async (event: any) => {
  console.log('Connector event received:', event);
  
  // Add your connector logic here
  
  return {
    statusCode: 200,
    body: JSON.stringify({ message: 'Connector executed successfully' })
  };
};
