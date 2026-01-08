from dataclasses import dataclass
from datetime import datetime
from enum import Enum
from typing import Optional

from bson import ObjectId

from modules.application.base_model import BaseModel


class TaskStatus(str, Enum):
    PENDING = "pending"
    IN_PROGRESS = "in_progress"
    COMPLETED = "completed"


class TaskPriority(str, Enum):
    LOW = "low"
    MEDIUM = "medium"
    HIGH = "high"


@dataclass
class TaskModel(BaseModel):
    account_id: str
    description: str
    title: str
    active: bool = True
    created_at: Optional[datetime] = datetime.now()
    id: Optional[ObjectId | str] = None
    priority: TaskPriority = TaskPriority.MEDIUM
    status: TaskStatus = TaskStatus.PENDING
    updated_at: Optional[datetime] = datetime.now()

    @classmethod
    def from_bson(cls, bson_data: dict) -> "TaskModel":
        return cls(
            account_id=bson_data.get("account_id", ""),
            active=bson_data.get("active", True),
            created_at=bson_data.get("created_at"),
            description=bson_data.get("description", ""),
            id=bson_data.get("_id"),
            priority=TaskPriority(bson_data.get("priority", TaskPriority.MEDIUM.value)),
            status=TaskStatus(bson_data.get("status", TaskStatus.PENDING.value)),
            title=bson_data.get("title", ""),
            updated_at=bson_data.get("updated_at"),
        )
    
    def to_bson(self) -> dict:
        data = super().to_bson()
        data["priority"] = self.priority.value
        data["status"] = self.status.value
        return data

    @staticmethod
    def get_collection_name() -> str:
        return "tasks"
