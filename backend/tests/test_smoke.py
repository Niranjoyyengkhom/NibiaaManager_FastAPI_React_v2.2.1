from fastapi.testclient import TestClient
from app.main import app
import os

# Set env vars for test if needed, though app/main.py uses defaults
os.environ["ADMIN_EMAIL"] = "adminuser@nibiaa.com"
os.environ["ADMIN_PASSWORD"] = "admin12"

client = TestClient(app)

def test_api_health():
    response = client.get("/api_health")
    assert response.status_code == 200
    assert response.json() == {"message": "Welcome to Nibiaa Manager API"}

def test_admin_login():
    # Login to get token
    # Based on auth.py, the route is /token (no prefix)
    response = client.post(
        "/token",
        data={"username": "adminuser@nibiaa.com", "password": "admin12"}
    )
    if response.status_code != 200:
        print(f"Login failed: {response.text}")
    assert response.status_code == 200
    data = response.json()
    assert "access_token" in data
    assert data["token_type"] == "bearer"
    
    return data["access_token"]

def test_get_users_protected():
    # First login
    token = test_admin_login()
    
    # Try to access a protected route
    # auth.py has @router.get("/users/me")
    
    headers = {"Authorization": f"Bearer {token}"}
    response = client.get("/users/me", headers=headers)
    assert response.status_code == 200
    user_data = response.json()
    assert user_data["email"] == "adminuser@nibiaa.com"
