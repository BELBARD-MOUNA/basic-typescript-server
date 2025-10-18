// Centralized error handling middleware
const errorHandling = (err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong', 
    details: err.message
 });
}

export default errorHandling;