from django.db import models

# Create your models here.
from datetime import datetime, timedelta
from django.db import models
from django.contrib.auth.models import User
# from ckeditor.fields import RichTextField
import uuid
from django.utils import timezone
from account.models import User, Academy, Host, Learner
# from moviepy.editor import *
import subprocess
import boto3
from django.utils.text import slugify
from account.dropdowns import user_type


################################
# Category Model
################################

class Category(models.Model):
    name=models.CharField(max_length=2000, unique=True)  

    def __str__(self):
        return self.name
    

################################
# SubCategory Model
################################

class SubCategory(models.Model):
    name=models.CharField(max_length=2000, unique=True) 
    
    def __str__(self):
        return self.name


################################
# SubCategory Model
################################

class Course(models.Model):
    # id = models.UUIDField(primary_key=True, default=uuid.uuid1, editable=False, unique=True)
    name = models.CharField(max_length=2000,blank=True,null=True, unique=True)
    slug = models.SlugField(blank=True, null=True, unique=True)
    user_type = models.CharField(choices= user_type, max_length=10, blank=True, null=True)
    academy = models.ForeignKey(Academy, on_delete=models.CASCADE, null = True, blank = True)
    host=models.ForeignKey(Host,on_delete=models.CASCADE, blank=True, null=True)
    enroller_user=models.ManyToManyField(Learner,blank=True, through="Enrollment", related_name="learners_enrolled") 
    category=models.ForeignKey(Category, on_delete=models.SET_NULL, null=True, related_name="categorys_course", blank=True)
    subCategory=models.ForeignKey(SubCategory, on_delete=models.SET_NULL, null=True, blank=True)
    description=models.TextField(null=True, blank=True)
    image_course=models.ImageField(null=True, blank=True, default='blank_course.png',upload_to='course/')
    # price = models.DecimalField(null=True, blank=True, default=0, max_digits=100, decimal_places=2)
    small_description = models.TextField(null=True, blank=True)
    learned = models.TextField(null = True, blank = True)
    created_at=models.DateTimeField(auto_now_add=True, null=True, blank = True)
    updated_at=models.DateTimeField(null=True, blank =True)
    rating=models.FloatField(null=True, blank = True, default=0)
    total_video=models.IntegerField(null=True, blank = True, )
    vidoes_time=models.CharField(max_length=2000,null=True, blank = True)
    total_module=models.IntegerField(null=True, blank = True, )

    def __str__(self):
        return str(self.name)
    
    def save(self, *args, **kwargs):
        if self.slug is None:
            self.slug = slugify(self.name)
        #self.total_video = Video.objects.filter(course=self).count()
        #self.total_module = Module.objects.filter(course=self).count()
        #time = sum([video.duration for video in Video.objects.filter(course=self)])
        #self.videos_time = str(timedelta(seconds=time))
        super().save(*args, **kwargs)

    def __str__(self):
        return str(self.name)


################################
# Enrollment Model
################################

class Enrollment(models.Model): 
    approved = models.BooleanField(default=False, blank=True)
    course = models.ForeignKey(Course, related_name="enrollments",on_delete=models.CASCADE)
    learner = models.ForeignKey(Learner, related_name="learners_courses", on_delete=models.CASCADE)

    # class Meta:
    #     unique_together = ('course', 'learner')

    def __str__(self):
        return f"{self.course} - {self.learner}"


################################
# Module Model
################################

class Module(models.Model):
    name = models.CharField(max_length=2000, blank=True, null=True)
    course = models.ForeignKey(Course, on_delete=models.CASCADE, related_name="course_modules", blank=True, null=True)
    number = models.IntegerField(null=True, blank=True)   
    description = models.TextField(null=True, blank=True)
    total_video = models.IntegerField(null=True, blank=True)
    total_notes = models.IntegerField(null=True, blank=True)
    duration = models.CharField(max_length=2000, blank=True, null=True)

    def save(self, *args, **kwargs):
        # self.total_video = Video.objects.filter(module=self).count()
        # time = sum([video.duration for video in Video.objects.filter(module=self)])
        # print(time)
        # self.duration = str(timedelta(seconds=time))
        super().save(*args, **kwargs)

    def __str__(self):
        return self.name


################################
# Resources Model
################################

class Resources(models.Model):
    course = models.ForeignKey(Course, on_delete=models.CASCADE, related_name = "course_resources", null=True, blank=True)
    module = models.ForeignKey(Module, related_name="modules_resources", on_delete=models.CASCADE, default=None, null=True)
    url = models.URLField(verbose_name="link", null=True, blank=True)
    file = models.FileField(upload_to="resources", null=True, blank=True)

    def __str__(self):
        return f"{self.module}"
    
################################
# Video Model
################################

class Video(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid1, editable=False, unique=True)
    name = models.CharField(max_length=2000, null=True, blank=True)
    number=models.IntegerField(null=True)
    course=models.ForeignKey(Course,on_delete=models.SET_NULL, related_name="course_video", blank=True,null=True)
    module = models.ForeignKey(Module, on_delete=models.CASCADE, related_name="module_videos", blank=True, null=True)
    video = models.FileField(upload_to="CourseVideos", null=True, blank=True)
    duration = models.IntegerField(default=0)

    def save(self, *args, **kwargs):
        super().save(*args, **kwargs)
        try:
            temp_file_path = '/tmp1/temp_video.mp4'  # Or any other temporary path
            s3 = boto3.client('s3')
            s3.download_file("y-plan-video-storage", "CourseVideos/", temp_file_path)
            cmd = ['ffprobe', '-i', self.video.path, '-show_entries', 'format=duration', '-v', 'quiet', '-of', 'csv=p=0']
            output = subprocess.check_output(cmd)
            self.duration = int(float(output))
        except Exception as e:
            print(f"Error getting video duration: {e}")

    def __str__(self):
        # return str(self.video)[13:]
        return f"{self.name}-{self.id}"
    

################################
# SubCategory Model
################################

class Comment(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False, unique=True)
    learner=models.ForeignKey(Learner, on_delete=models.CASCADE,null=True,blank=True)
    description=models.TextField(null=True, blank=True)
    video = models.ForeignKey(Video, null=True, blank=True, on_delete=models.CASCADE)
    course = models.ForeignKey(Course, related_name="course_comments", null=True, blank=True, on_delete=models.CASCADE)
    def save(self, *args, **kwargs):
        if self.video and self.course :
            raise ValueError("Comment can only be linked to a video or a Course, not both.")
        super().save(*args, **kwargs)
    

################################
# SubCategory Model
################################

class SubComment(models.Model):
    learner=models.ForeignKey(Learner, on_delete=models.CASCADE, null=True,blank=True)
    comment=models.ForeignKey(Comment, on_delete=models.CASCADE, related_name="comments_subcomments", null=True,blank=True)
    description=models.TextField(null=True, blank=True)


################################
# SubCategory Model
################################

class Notes(models.Model):
    learner=models.ForeignKey(Learner, on_delete=models.CASCADE,null=True,blank=True)
    description=models.TextField(null=True, blank=True) 
    number=models.IntegerField()
    video = models.ForeignKey(Video, null=True, blank=True, on_delete=models.CASCADE, related_name="video_notes")
    module = models.ForeignKey(Module, null=True, blank=True, on_delete=models.CASCADE)
    course = models.ForeignKey(Course, null=True, blank=True, on_delete=models.CASCADE)
     
    def save(self, *args, **kwargs):
        foreign_key_count = sum([bool(getattr(self, f)) for f in ['video', 'module', 'course']])
        if foreign_key_count > 1:
            raise ValueError("Comment can only be linked to one of video, module, or Course.")
        super().save(*args, **kwargs) 


################################
# SubCategory Model
################################

class LearnerProgress(models.Model):
    learner = models.ForeignKey(Learner, on_delete=models.CASCADE, blank=True, null=True, related_name="learners_progress")
    course = models.ForeignKey(Course, on_delete=models.CASCADE, blank=True, null=True)
    number_of_videos_watched = models.IntegerField(default=0)
    total_number_of_videos = models.IntegerField(default=0)
    last_video_watched = models.ForeignKey(
        Video,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        verbose_name="last video watched",
    )
    minutes_watched = models.IntegerField(default=0)
    # add "completed" here
    progress_percent = models.FloatField(default=0)

    class Meta:
        unique_together = ('course', 'learner')

    def save(self, *args, **kwargs):
        if self.total_number_of_videos == 0:
            self.progress_percent = 0
        else:
            self.progress_percent = (
                self.number_of_videos_watched / self.total_number_of_videos
            ) * 100
        super().save(*args, **kwargs)  

    def __str__(self):
        return f"{self.learner}" 


################################
# SubCategory Model
################################

class CourseProgress(models.Model):
    course = models.ForeignKey(Course, on_delete=models.CASCADE, blank=True, null=True)
    total_number_of_videos = models.IntegerField(default=0)
    number_of_videos_watched = models.IntegerField(default=0)
    total_number_of_learner = models.IntegerField(default=0)
    total_progress_percent = models.FloatField(default=0)

    def calculate_progress_percent(self):
        if self.total_number_of_learner == 0:
            self.total_progress_percent = 0
        else:
            self.total_progress_percent = (self.number_of_videos_watched / (self.total_number_of_videos * self.total_number_of_learner)) * 100

    # def save(self, *args, **kwargs):
    #     self.total_number_of_learner = self.course.enroller_user.count()
    #     #self.total_number_of_videos = self.course.video_set.count()
    #     self.number_of_videos_watched = sum([learnerprogress.number_of_videos_watched for learnerprogress in LearnerProgress.objects.filter(course=self.course)])
    #     self.calculate_progress_percent()
    #     super().save(*args, **kwargs)


################################
# SubCategory Model
################################

class Quiz(models.Model):
    course = models.ForeignKey(Course, related_name="courses_quiz", on_delete=models.CASCADE)
    # video = models.ForeignKey(Video, related_name="videos_quiz", on_delete=models.CASCADE)
    module = models.ForeignKey(Module, related_name="modules_quiz", on_delete=models.CASCADE, default=None, null=True)
    total_questions = models.IntegerField(default=0, null=True)
    start_time = models.DurationField(default=timedelta(seconds=0), null=True)
    pass_mark = models.FloatField(default=0, null=True)

    # def save(self, *args, **kwargs):
    #     # self.total_video = Video.objects.filter(module=self).count()
    #     self.total_questions = Question.objects.filter(quiz=self).count()
    #     # time = sum([video.duration for video in Video.objects.filter(module=self)])
    #     # print(time)
    #     # self.duration = str(timedelta(seconds=time))
    #     super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.course}"
    

################################
# SubCategory Model
################################

class Question(models.Model):
    quiz = models.ForeignKey(Quiz, related_name="quizs_question", on_delete=models.CASCADE)
    text = models.CharField(max_length=1000)

    def __str__(self):
        return f"{self.text}"


################################
# SubCategory Model
################################

class Choice(models.Model):
    question = models.ForeignKey(Question, related_name='questions_choices', on_delete=models.CASCADE)
    text = models.CharField(max_length=255)
    is_correct = models.BooleanField(default=False)

    def __str__(self):
        return self.text


################################
# Answer Model
################################

class Answer(models.Model):
    learner = models.ForeignKey(Learner, related_name="learners_answer", on_delete=models.CASCADE, null=True)
    question = models.ForeignKey(Question, related_name="questions_answer", on_delete=models.CASCADE)
    # text = models.CharField(max_length=1000)
    choice = models.ForeignKey(Choice, on_delete=models.CASCADE, null=True)
    # is_correct = models.BooleanField(default=False)


    # class Meta:
    #     unique_together = ('learner', 'question')

    def is_correct(self):
        return self.choice.is_correct

################################
# QuizResult Model
################################
class QuizResult(models.Model):
    learner = models.ForeignKey(Learner, related_name="learners_quizes", on_delete=models.CASCADE)
    quiz = models.ForeignKey(Quiz, related_name="quizes_results", on_delete=models.CASCADE)
    attempted = models.BooleanField(default=False, null=True)
    score = models.FloatField( null=True)
    correct_answers = models.IntegerField( null=True)
    total_questions = models.IntegerField( null=True)
    timestamp = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f'{self.learner} - {self.quiz.course.name} - {self.score}'
    

################################
# SubCategory Model
################################

class Monitor(models.Model):
    learner=models.OneToOneField(Learner, on_delete=models.CASCADE,null=True,blank=True)
    ip=models.CharField(max_length=2000,blank=True,null=True)
    country=models.CharField(max_length=2000,blank=True,null=True)
    city=models.CharField(max_length=2000,blank=True,null=True)
    region=models.CharField(max_length=2000,blank=True,null=True)
    timeZone=models.CharField(max_length=2000,blank=True,null=True)
    browser=models.CharField(max_length=2000,blank=True,null=True)
    browser_version=models.CharField(max_length=2000,blank=True,null=True)
    operating_system=models.CharField(max_length=2000,blank=True,null=True)
    device=models.CharField(max_length=2000,blank=True,null=True)
    language=models.CharField(max_length=2000,blank=True,null=True)
    screen_resolution=models.CharField(max_length=2000,blank=True,null=True)
    referrer=models.CharField(max_length=2000,blank=True,null=True)
    landing_page=models.CharField(max_length=2000,blank=True,null=True)
    timestamp=models.DateTimeField(default=timezone.now)
    frequency=models.IntegerField(default=0,null=True,blank=True)

    # class Meta:
    #     unique_together = ('user', 'ip', 'landing_page')


################################
# Project Model
################################

class Project(models.Model):
    name = models.CharField(max_length=100, null=True, blank=True)
    description = models.CharField(max_length=1000, null=True, blank=True)
    file = models.FileField(upload_to="project_files", null=True, blank=True)
    duration = models.IntegerField(null=True, blank=True)
    is_paid = models.BooleanField(default=False, null=True, blank=True)

    def __str__(self):
        return self.name
    


################################
# Project Assignment Model
################################
class ProjectAssignment(models.Model):
    learner = models.ForeignKey(Learner, on_delete=models.CASCADE, null=True, blank=True)
    project = models.ForeignKey(Project, on_delete=models.CASCADE, null=True, blank=True)

    def __str__(self):
        return f"{self.learner} - {self.project}"