from bson.objectid import ObjectId

from modules.comment.internal.store.comment_repository import CommentRepository
from modules.comment.internal.comment_util import CommentUtil
from modules.comment.errors import CommentNotFoundError
from modules.comment.types import Comment, GetCommentsByTaskParams


class CommentReader:
    @staticmethod
    def get_comment(*, account_id: str, comment_id: str) -> Comment:
        comment_bson = CommentRepository.collection().find_one(
            {"_id": ObjectId(comment_id), "account_id": account_id, "active": True}
        )
        if comment_bson is None:
            raise CommentNotFoundError(comment_id=comment_id)
        return CommentUtil.convert_comment_bson_to_comment(comment_bson)

    @staticmethod
    def get_comments_by_task(*, params: GetCommentsByTaskParams) -> list[Comment]:
        cursor = (
            CommentRepository.collection()
            .find({"account_id": params.account_id, "task_id": params.task_id, "active": True})
            .sort([("created_at", -1), ("_id", -1)])
        )
        comments_bson = list(cursor)
        return [CommentUtil.convert_comment_bson_to_comment(bson) for bson in comments_bson]
