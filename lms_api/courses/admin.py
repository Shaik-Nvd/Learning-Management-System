from django.contrib import admin
from .models import *
# Register your models here.


admin.site.register(Category)
admin.site.register(SubCategory)
admin.site.register(Course)
admin.site.register(Resources)
admin.site.register(Enrollment)
admin.site.register(Module)
admin.site.register(Video)
admin.site.register(Comment)
admin.site.register(SubComment)
admin.site.register(Notes)
admin.site.register(LearnerProgress)
admin.site.register(CourseProgress)
admin.site.register(Quiz)
admin.site.register(Question)
admin.site.register(Choice)
admin.site.register(Answer)
admin.site.register(QuizResult)
admin.site.register(Monitor)
admin.site.register(Project)
admin.site.register(ProjectAssignment)