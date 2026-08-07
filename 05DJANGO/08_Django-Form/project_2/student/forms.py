from django import forms
class AllFieldsForm(forms.Form):

    name = forms.CharField(

        # -------------------------------
        # CHARFIELD SPECIAL ARGUMENTS
        # -------------------------------

        max_length=100,          # Maximum allowed characters

        min_length=3,            # Minimum required characters

        strip=True,              # Removes spaces from start/end

        empty_value="No Name",   # Default value if field becomes empty -----

        # -------------------------------
        # COMMON FIELD ARGUMENTS
        # -------------------------------

         required=True,           # Field must be filled

        label="Full Name",       # Custom label shown in HTML

        initial="Rajneesh",      # Default value shown initially

        help_text="Enter your full name",
        # Small help message below field

        disabled=False,
        # True = user cannot edit field

        localize=False,
        # Used for localization formatting

        label_suffix=" :",
        # Adds symbol after label

        validators=[],
        # Custom validation functions list

        error_messages={
            'required': 'Name is required',
            'min_length': 'Minimum 3 characters needed',
            'max_length': 'Maximum 100 characters allowed'
        },

        widget=forms.TextInput(

            attrs={
                'class': 'form-control',

                # CSS class

                'placeholder': 'Enter Name',

                # Placeholder text

                'id': 'user_name',

                # HTML id

                'style': 'color:blue;',

                # Inline CSS

                'autocomplete': 'off',

                # Disable browser suggestions

                'title': 'Type your full name'

                # Tooltip text
            }
        )
    )


#     email = forms.EmailField()

#     password = forms.CharField(
#         widget=forms.PasswordInput()
#     )

#     description = forms.CharField(
#         widget=forms.Textarea
#     )

#     # Number Fields

#     age = forms.IntegerField()

#     price = forms.FloatField()

#     salary = forms.DecimalField(
#         max_digits=10,
#         decimal_places=2
#     )

#     # Boolean Field

#     agree = forms.BooleanField()

#     # Choice Fields

#     gender = forms.ChoiceField(
#         choices=[
#             ('M', 'Male'),
#             ('F', 'Female'),
#             ('O', 'Other')
#         ]
#     )

#     skills = forms.MultipleChoiceField(
#         choices=[
#             ('python', 'Python'),
#             ('django', 'Django'),
#             ('js', 'JavaScript')
#         ]
#     )

#     number_choice = forms.TypedChoiceField(
#         choices=[
#             (1, 'One'),
#             (2, 'Two')
#         ],
#         coerce=int
#     )

#     multiple_numbers = forms.TypedMultipleChoiceField(
#         choices=[
#             (1, 'One'),
#             (2, 'Two')
#         ],
#         coerce=int
#     )

#     # Date and Time Fields

#     dob = forms.DateField()

#     login_time = forms.TimeField()

#     created_at = forms.DateTimeField()

#     duration = forms.DurationField()

#     # Validation Fields

#     mobile = forms.RegexField(
#         regex=r'^[0-9]{10}$'
#     )

#     website = forms.URLField()

#     slug = forms.SlugField()

#     # IP Fields

#     ip_address = forms.GenericIPAddressField()

#     # UUID and JSON

#     uuid = forms.UUIDField()

#     json_data = forms.JSONField()

#     # File Fields

#     resume = forms.FileField()

#     profile_image = forms.ImageField()

#     # Split Date Time

#     schedule = forms.SplitDateTimeField()

#     # Combo Field

#     combo = forms.ComboField(
#         fields=[
#             forms.CharField(max_length=20),
#             forms.EmailField()
#         ]
#     )












    # Model Fields
#     student = forms.ModelChoiceField(
#         queryset=Student.objects.all()
#     )

#     students = forms.ModelMultipleChoiceField(
#         queryset=Student.objects.all()
#     )