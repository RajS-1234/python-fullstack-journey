from django import forms

class RegisterForm(forms.Form):
    username = forms.CharField(max_length=100)
    email = forms.EmailField()
    password = forms.CharField(
        max_length=100,
        widget=forms.PasswordInput
    )

    def clean_username(self):
        username = self.cleaned_data.get('username')

        if len(username) < 5:
            raise forms.ValidationError(
                "Username must be at least 5 characters long."
            )

        return username

    def clean_email(self):
        email = self.cleaned_data.get('email')

        if not email.endswith('@example.com'):
            raise forms.ValidationError(
                "Please use a valid email address."
            )

        return email

    def clean_password(self):
        password = self.cleaned_data.get('password')

        if len(password) < 8:
            raise forms.ValidationError(
                "Password must be at least 8 characters long."
            )

        return password

    def clean(self):
        cleaned_data = super().clean()

        username = cleaned_data.get("username")
        email = cleaned_data.get("email")
        password = cleaned_data.get("password")

        # Write validation here only if it depends on
        # more than one field.

        return cleaned_data