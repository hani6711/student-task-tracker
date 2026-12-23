// Any URL that matched no route
function notFound(req, res) {
  res.status(404).json({ message: 'Route not found' });
}

// Central error handler: bad JSON is the client's fault (400), everything else is 500
function errorHandler(err, req, res, next) {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'Request body is not valid JSON' });
  }
  console.error(err);
  res.status(500).json({ message: 'Internal server error' });
}

module.exports = { notFound, errorHandler };
