// API route for vocabulary management
// This can be extended for server-side storage in the future

export default function handler(req, res) {
  const { method } = req;

  switch (method) {
    case 'GET':
      // In a real application, this would fetch from a database
      res.status(200).json({
        message: 'Use localStorage for client-side storage',
        note: 'This endpoint is reserved for future server-side implementation'
      });
      break;

    case 'POST':
      // In a real application, this would save to a database
      res.status(200).json({
        success: true,
        message: 'Vocabulary would be saved here in production'
      });
      break;

    case 'DELETE':
      // In a real application, this would delete from a database
      res.status(200).json({
        success: true,
        message: 'Vocabulary would be deleted here in production'
      });
      break;

    default:
      res.setHeader('Allow', ['GET', 'POST', 'DELETE']);
      res.status(405).end(`Method ${method} Not Allowed`);
  }
}
