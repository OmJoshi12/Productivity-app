from server import app

from modules.authentication.types import AccessTokenErrorCode
from modules.task.types import TaskErrorCode
from modules.comment.types import CommentErrorCode
from tests.modules.comment.base_test_comment import BaseTestComment


class TestCommentApi(BaseTestComment):
    def test_create_comment_success(self) -> None:
        account, token = self.create_account_and_get_token()
        task = self.create_test_task(account_id=account.id)
        data = {"content": self.DEFAULT_COMMENT_CONTENT}
        response = self.make_authenticated_request("POST", account.id, token, task_id=task.id, data=data)
        assert response.status_code == 201
        assert response.json is not None
        self.assert_comment_response(
            response.json,
            account_id=account.id,
            task_id=task.id,
            content=self.DEFAULT_COMMENT_CONTENT,
        )

    def test_create_comment_task_not_found(self) -> None:
        account, token = self.create_account_and_get_token()
        non_existent_task_id = "507f1f77bcf86cd799439011"
        data = {"content": self.DEFAULT_COMMENT_CONTENT}
        response = self.make_authenticated_request("POST", account.id, token, task_id=non_existent_task_id, data=data)
        assert response.status_code == 404
        assert response.json.get("code") == TaskErrorCode.NOT_FOUND

    def test_create_comment_missing_content(self) -> None:
        account, token = self.create_account_and_get_token()
        task = self.create_test_task(account_id=account.id)
        data = {}
        response = self.make_authenticated_request("POST", account.id, token, task_id=task.id, data=data)
        assert response.status_code == 400
        assert response.json.get("code") == CommentErrorCode.BAD_REQUEST

    def test_create_comment_no_auth(self) -> None:
        account, _ = self.create_account_and_get_token()
        task = self.create_test_task(account_id=account.id)
        data = {"content": self.DEFAULT_COMMENT_CONTENT}
        response = self.make_unauthenticated_request("POST", account.id, task_id=task.id, data=data)
        assert response.status_code == 401
        assert response.json.get("code") == AccessTokenErrorCode.AUTHORIZATION_HEADER_NOT_FOUND

    def test_update_comment_success(self) -> None:
        account, token = self.create_account_and_get_token()
        task = self.create_test_task(account_id=account.id)
        comment = self.create_test_comment(account_id=account.id, task_id=task.id)
        data = {"content": "Updated content"}
        response = self.make_authenticated_request("PUT", account.id, token, comment_id=comment.id, data=data)
        assert response.status_code == 200
        self.assert_comment_response(response.json, id=comment.id, account_id=account.id, task_id=task.id, content="Updated content")

    def test_update_comment_not_found(self) -> None:
        account, token = self.create_account_and_get_token()
        non_existent_comment_id = "507f1f77bcf86cd799439011"
        data = {"content": "Updated content"}
        response = self.make_authenticated_request("PUT", account.id, token, comment_id=non_existent_comment_id, data=data)
        assert response.status_code == 404
        assert response.json.get("code") == CommentErrorCode.NOT_FOUND

    def test_update_comment_missing_content(self) -> None:
        account, token = self.create_account_and_get_token()
        task = self.create_test_task(account_id=account.id)
        comment = self.create_test_comment(account_id=account.id, task_id=task.id)
        data = {}
        response = self.make_authenticated_request("PUT", account.id, token, comment_id=comment.id, data=data)
        assert response.status_code == 400
        assert response.json.get("code") == CommentErrorCode.BAD_REQUEST

    def test_delete_comment_success(self) -> None:
        account, token = self.create_account_and_get_token()
        task = self.create_test_task(account_id=account.id)
        comment = self.create_test_comment(account_id=account.id, task_id=task.id)
        delete_response = self.make_authenticated_request("DELETE", account.id, token, comment_id=comment.id)
        assert delete_response.status_code == 204
        list_response = self.make_authenticated_request("GET", account.id, token, task_id=task.id)
        assert list_response.status_code == 200
        assert isinstance(list_response.json, list)
        assert len(list_response.json) == 0

    def test_delete_comment_not_found(self) -> None:
        account, token = self.create_account_and_get_token()
        non_existent_comment_id = "507f1f77bcf86cd799439011"
        response = self.make_authenticated_request("DELETE", account.id, token, comment_id=non_existent_comment_id)
        assert response.status_code == 404
        assert response.json.get("code") == CommentErrorCode.NOT_FOUND

    def test_get_comments_no_auth(self) -> None:
        account, _ = self.create_account_and_get_token()
        task = self.create_test_task(account_id=account.id)
        response = self.make_unauthenticated_request("GET", account.id, task_id=task.id)
        assert response.status_code == 401
        assert response.json.get("code") == AccessTokenErrorCode.AUTHORIZATION_HEADER_NOT_FOUND

    def test_invalid_json_body(self) -> None:
        account, token = self.create_account_and_get_token()
        task = self.create_test_task(account_id=account.id)
        invalid_json_data = "invalid json"
        with app.test_client() as client:
            response = client.post(
                self.get_comments_api_url(account.id, task.id),
                headers={**self.HEADERS, "Authorization": f"Bearer {token}"},
                data=invalid_json_data,
            )
        assert response.status_code == 400
