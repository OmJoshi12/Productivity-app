from modules.comment.internal.store.comment_model import CommentModel
from modules.comment.types import Comment


class CommentUtil:
    @staticmethod
    def convert_comment_bson_to_comment(bson_data: dict) -> Comment:
        model = CommentModel.from_bson(bson_data)
        return Comment(id=str(model.id), account_id=model.account_id, task_id=model.task_id, content=model.content)
