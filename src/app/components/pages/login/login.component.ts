import { Component } from '@angular/core';

@Component({
  selector: 'app-login',
  standalone: true,
  styles: [
    `
      .login-container {
        display: flex;
        height: 100vh;
        overflow: hidden;
      }
      .image-div {
        flex: 1;
        display: flex;
        justify-content: center;
        align-items: center;
      }

      .image-div img {
        width: 50%;
      }
      .login-div {
        width: 30%;
        margin: auto 90px auto 40px;
        padding: 48px;
        background: #fff;
        border-radius: 20px;
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.08);
      }

      h2 {
        margin: 0 0 12px;
        font-size: 36px;
        font-weight: 700;
        color: #111827;
      }

      p {
        margin: 0 0 40px;
        color: #6b7280;
        font-size: 16px;
      }

      .form-group {
        display: flex;
        flex-direction: column;
        margin-bottom: 20px;
      }

      label {
        margin-bottom: 8px;
        font-size: 14px;
        font-weight: 600;
        color: #374151;
      }

      input {
        height: 52px;
        padding: 0 16px;
        border: 1px solid #d1d5db;
        border-radius: 10px;
        outline: none;
        font-size: 15px;
        transition: 0.3s;
      }

      input:focus {
        border-color: #2563eb;
        box-shadow: 0 0 0 4px rgba(37, 99, 235, 0.12);
      }

      button {
        height:50px;
        width: 100%;
        border: none;
        border-radius: 10px;
        background: #2563eb;
        color: #fff;
        font-size: 16px;
        font-weight: 600;
        cursor: pointer;
        transition: 0.3s;
      }
    `,
  ],
  template: `
    <div class="login-container">
      <section class="image-div">
        <img src="/assets/login-image.jpeg" alt="Login" />
      </section>

      <section class="login-div">
        <h2>Welcome Back 👋</h2>
        <p>Sign in to continue to your portfolio.</p>

        <div class="form-group">
          <label>Email</label>
          <input type="email" placeholder="Enter your email" />
        </div>

        <div class="form-group">
          <label>Password</label>
          <input type="password" placeholder="Enter your password" />
        </div>

        <button>Sign In</button>
      </section>
    </div>
  `,
})
export class LoginComponent {}
