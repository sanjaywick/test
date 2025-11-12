# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e3]:
    - generic [ref=e4]:
      - generic [ref=e5]: Welcome Back
      - generic [ref=e6]: Sign in to your LatePlate Finder account
    - generic [ref=e7]:
      - generic [ref=e8]:
        - generic [ref=e9]:
          - generic [ref=e10]: Email
          - textbox "Email" [ref=e11]: test@example.com
        - generic [ref=e12]:
          - generic [ref=e13]: Password
          - textbox "Password" [ref=e14]: wrongpassword
        - button "Sign In" [ref=e15] [cursor=pointer]
      - paragraph [ref=e17]:
        - text: Don't have an account?
        - link "Sign up" [ref=e18] [cursor=pointer]:
          - /url: /auth/signup
  - region "Notifications (F8)" [ref=e19]:
    - list [ref=e21]:
      - listitem [ref=e22]:
        - generic [ref=e23]:
          - generic [ref=e24]: Login failed
          - generic [ref=e25]: Invalid credentials
        - button [ref=e26] [cursor=pointer]:
          - img [ref=e27] [cursor=pointer]
  - alert [ref=e31]
  - status [ref=e32]: Notification Login failedInvalid credentials
```