class BusinessLensError(Exception):
    """Base application error."""

    def __init__(self, message: str, status_code: int = 500) -> None:
        self.message = message
        self.status_code = status_code
        super().__init__(message)


class NotFoundError(BusinessLensError):
    def __init__(self, message: str = "Resource not found") -> None:
        super().__init__(message, status_code=404)


class ValidationError(BusinessLensError):
    def __init__(self, message: str = "Validation failed") -> None:
        super().__init__(message, status_code=422)
