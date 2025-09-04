from rest_framework import serializers
from courses.models import *


################################
# Category Serializer 
################################

class CategorySerializer(serializers.ModelSerializer):

    class Meta:
        model = Category
        fields = "__all__"


################################
# SubCategory Serializer 
################################

class SubCategorySerializer(serializers.ModelSerializer):

    class Meta:
        model = SubCategory
        fields = "__all__"


################################
# Module Serializer 
################################

class ModuleSerializer(serializers.ModelSerializer):

    class Meta:
        model = Module
        fields = "__all__"


################################
# Course Serializer 
################################

class CourseSerializer(serializers.ModelSerializer):
    class Meta:
        model = Course
        fields = "__all__"

################################
# Course Update Serializer 
################################

class UpdateCourseSerializer(serializers.ModelSerializer):
    class Meta:
        model = Course
        fields = ["name", "description", "small_description"]


################################
# Create Course Serializer 
################################

class CreateCourseSerializer(serializers.Serializer):
    name = serializers.CharField(max_length=2000 )
    slug = serializers.CharField(max_length=2000, required=False)
    academy = serializers.CharField(max_length=2000, required=False)
    host = serializers.CharField(max_length=2000, required=False)
    category = serializers.CharField(max_length=2000 )
    subCategory = serializers.CharField(max_length=2000, required=False)
    
    description = serializers.CharField(max_length=2000, required=False)
    small_description = serializers.CharField(max_length=2000, required=False)
    image_course = serializers.ImageField(required=False)

    # class Meta:
    #     model = Course
    #     fields = ["name","slug", "description", "small_description", "category", "subCategory", "image_course", "host", "academy"]

    def validate(self, attrs):
        name = attrs.get('name')
        category = Category.objects.get(id=attrs.get('category')) or None
        

        course = Course.objects.create(name=name, category=category) 
        course.academy =Academy.objects.get(id=attrs.get('academy')) or None

        course.host = Host.objects.get(id=attrs.get('host')) or None
        course.subCategory = SubCategory.objects.get(id=attrs.get('subCategory')) or None
        course.description = attrs.get('description')
        course.small_description = attrs.get('small_description')
        course.image_course = attrs.get('image_course')
        
        course.save()
        return attrs
        
################################
# GetCourse Serializer 
################################
    


class GetCourseSerializer(serializers.Serializer):
    name = serializers.CharField(max_length=2000) 
    slug = serializers.SlugField() 
    user_type = serializers.CharField(max_length=2000)
    academy = serializers.CharField(max_length=2000)
    host = serializers.CharField(max_length=2000)
    category = serializers.CharField(max_length=2000)
    subCategory = serializers.CharField(max_length=2000)
    description = serializers.CharField(max_length=2000)
    small_description = serializers.CharField(max_length=2000)
    image_course = serializers.ImageField()
    learned = serializers.CharField(max_length=2000)
    created_at = serializers.DateTimeField()
    updated_at = serializers.DateTimeField()
    rating = serializers.FloatField()
    total_video = serializers.IntegerField()
    # videos_time = serializers.CharField(max_length=2000)
    total_module = serializers.IntegerField()

class LastVideoWatchedSerializer(serializers.Serializer):
    id = serializers.CharField(max_length=2000)
    video = serializers.CharField(max_length=2000)

class CourseProgressSerializer(serializers.Serializer):
    # class Meta:
    #     model = Course 
    #     fields = ["id", "slug", "name","image_course", "description", "academy", "small_description"]
    id = serializers.CharField(max_length=2000)
    slug = serializers.CharField(max_length=2000)
    name = serializers.CharField(max_length=2000)
    image_course = serializers.ImageField() 
    description = serializers.CharField(max_length=2000)
    academy = serializers.CharField(max_length=2000)
    small_description = serializers.CharField(max_length=2000)

class GetCourseWithProgressSerializer(serializers.Serializer):
    # learner = serializers.CharField(max_length=2000)
    course = CourseProgressSerializer()
    # id = serializers.IntegerField()
    number_of_videos_watched = serializers.CharField(max_length=2000)
    total_number_of_videos = serializers.CharField(max_length=2000)
    last_video_watched = LastVideoWatchedSerializer()
    minutes_watched = serializers.CharField(max_length=2000)
    progress_percent = serializers.CharField(max_length=2000)
        

    # def validate(self, attrs):
    #     name = attrs.get("name")
    #     if name is None:
    #         raise serializers.ValidationError("Name is required")
        
    #     return attrs


################################
# Enrollment Serializer 
################################

class EnrollmentSerializer(serializers.ModelSerializer):

    class Meta:
        model = Enrollment
        fields = "__all__"


################################
# Assign Course Serializer 
################################

class AssignCourseSerializer(serializers.Serializer):
    learner = serializers.CharField(max_length=200)
    course = serializers.CharField(max_length=200)
    class Meta:
        fields = "__all__"


################################
# Requests Serializer 
################################

class RequestsSerializer(serializers.Serializer):
    id = serializers.IntegerField()
    approved = serializers.BooleanField()
    course = serializers.CharField(max_length=199 )
    learner = serializers.CharField(max_length=199 )

    class Meta:
        # model = Enrollment
        fields = "__all__"


################################
# Approve Request Serializer 
################################

class ApproveRequestSerializer(serializers.Serializer):
    id = serializers.IntegerField()

    class Meta:
        fields = "__all__"


################################
# Videos Serializer 
################################

class VideosSerializer(serializers.ModelSerializer):

    class Meta:
        model = Video
        fields = "__all__"

        
################################
# Learner Progress Serializer 
################################

class GetMyProgressSerializer(serializers.Serializer):
    # id = serializers.IntegerField()
    learner = serializers.CharField(max_length=199 )
    course = serializers.CharField(max_length=199 )
    number_of_videos_watched = serializers.CharField(max_length=199 )
    total_number_of_videos = serializers.CharField(max_length=199 )
    # last_video_watched = serializers.CharField(max_length=199 )
    last_video_watched = VideosSerializer()
    minutes_watched = serializers.IntegerField() 
    progress_percent = serializers.CharField(max_length=199 )

class LearnerProgressSerializer(serializers.Serializer):
    # id = serializers.IntegerField()
    completed = serializers.BooleanField()
    course = serializers.CharField(max_length=199 )
    # number_of_videos_watched = serializers.CharField(max_length=199 )
    # total_number_of_videos = serializers.CharField(max_length=199 )
    last_video_watched = serializers.CharField(max_length=199 )
    minutes_watched = serializers.CharField(max_length=199 )

    def validate(self, attrs):
        # course = attrs.get('course')
        learner = Learner.objects.get(user = self.context)
        course = Course.objects.get(slug=attrs.get('course'))
        progress = LearnerProgress.objects.get(course=course, learner=learner)
        # print(progress)
        # print(type(progress))
        if (attrs.get('completed')):
            progress.number_of_videos_watched +=1
        progress.last_video_watched = Video.objects.get(id=attrs.get("last_video_watched"))
        progress.minutes_watched = attrs.get("minutes_watched")
        # print(int(attrs.get("minutes_watched")))
        progress.save() 
        print("progress saved successfully", progress)
        return attrs

    


################################
# Resourses Serializer 
################################

class ResourcesSerializer(serializers.ModelSerializer):

    class Meta:
        model = Resources
        fields = "__all__"




################################
# Quiz Serializer 
################################

class QuizSerializer(serializers.ModelSerializer):

    class Meta:
        model = Quiz
        fields = "__all__"

################################
# Create Quiz Serializer 
################################

class CreateQuizSerializer(serializers.Serializer):
    id = serializers.IntegerField()
    slug = serializers.CharField(max_length=1000)

    def validate(self, attrs):
        try:
            course = Course.objects.get(slug=attrs.get('slug'))  
            module = Module.objects.get(id=attrs.get('id'))
            quiz = Quiz.objects.create(course=course, module=module)
            # quiz
        except Exception as e:
            print('create quiz failed', e)
            raise serializers.ValidationError(e)
        return attrs 

################################
# Question Serializer 
################################

class QuestionsSerializer(serializers.ModelSerializer):

    class Meta:
        model = Question
        fields = "__all__"
        

################################
# Choice Serializer 
################################

class ChoicesSerializer(serializers.ModelSerializer):

    class Meta:
        model = Choice
        fields = "__all__"        


################################
# Answer Serializer 
################################

class AnswersSerializer(serializers.ModelSerializer):

    class Meta:
        model = Answer
        fields = "__all__"


################################
# Project List Serializer 
################################

class CreateQuestionSerializer(serializers.Serializer):
    question = serializers.CharField(max_length=1000)
    choice1 = serializers.CharField(max_length=1000)
    choice2 = serializers.CharField(max_length=1000)
    choice3 = serializers.CharField(max_length=1000)
    choice4 = serializers.CharField(max_length=1000)
    correct_option = serializers.CharField(max_length=100)

    def validate(self, attrs):
        # print(self.context)
        # print(attrs.get('choice1'))
        correct_option = attrs.get('correct_option') 
        try:
            print(self.context)
            quiz = Quiz.objects.get(id=self.context)
            question = Question.objects.create(quiz=quiz, text = attrs.get('question'))
            a = Choice.objects.create(text = attrs.get('choice1'), question=question)
            b = Choice.objects.create(text = attrs.get('choice2'), question=question)
            c = Choice.objects.create(text = attrs.get('choice3'), question=question)
            d = Choice.objects.create(text = attrs.get('choice4'), question=question)
            # print(a, b, c, d)
            if "a" in correct_option:
                a.is_correct = True
                a.save()
            if "b" in correct_option:
                b.is_correct = True
                b.save()
            if "c" in correct_option:
                c.is_correct = True
                c.save()
            if "d" in correct_option:
                d.is_correct = True
                d.save()
        except Exception as e:
            # print('Upload resource failed', e)
            raise serializers.ValidationError(e)
        return attrs

################################
# Project List Serializer 
################################

class ChoiceAnswerSerializer(serializers.Serializer):
    question_id = serializers.IntegerField()
    choice_ids = serializers.ListField(
        child=serializers.IntegerField()
    )

class SubmitQuizSerializer(serializers.Serializer):
    answers = ChoiceAnswerSerializer(many=True)

    def validate_answers(self, value):
        validated_data = []
        correct_answers_count = 0
        for answer in value:
            question_id = answer['question_id']
            choice_ids = answer['choice_ids']
            try:
                question = Question.objects.get(id=question_id)
            except Question.DoesNotExist:
                raise serializers.ValidationError(f'Question with id {question_id} does not exist.')

            for choice_id in choice_ids:
                try:
                    choice = Choice.objects.get(id=choice_id, question=question)
                except Choice.DoesNotExist:
                    raise serializers.ValidationError(f'Choice with id {choice_id} does not exist for question {question_id}.')
                # Check if the selected choice is correct
                if choice.is_correct:
                    correct_answers_count += 1

                validated_data.append({
                    'question': question,
                    'choice': choice,
                    "correct_answers_count": correct_answers_count
                })
        return validated_data


################################
# Project List Serializer 
################################

class ProjectListSerializer(serializers.ModelSerializer):

    class Meta:
        model = Project
        fields = "__all__"


    
################################
# Upload Module Serializer 
################################
    
class UploadModuleSerializer(serializers.Serializer):
    name = serializers.CharField(max_length=199 )
    description = serializers.CharField(max_length=199 )

    def validate(self, attrs):
        try:
            course = Course.objects.get(slug=self.context.get("slug"))
            module = Module.objects.create(course=course, name=attrs.get("name"), description= attrs.get("description"))
        except Exception as e:
            print('Upload Module failed', e)
            raise serializers.ValidationError(e)
        return attrs
    

################################
# Upload Resources Serializer 
################################

class UploadResourcesSerializer(serializers.Serializer):
    id = serializers.IntegerField()
    slug = serializers.CharField(max_length=1000)
    url = serializers.CharField(max_length=199 )
    file = serializers.FileField( required=False )

    def validate(self, attrs):
        try:
            course = Course.objects.get(slug=attrs.get("slug"))
            module = Module.objects.get(id=attrs.get("id"))
            # url = Course.objects.get(slug=self.context.get("url"))
            url =  attrs.get('url')
            file =  attrs.get('file')
            resource = Resources.objects.create(course=course, module=module, url=url, file=file)
        except Exception as e:
            # print('Upload resource failed', e)
            raise serializers.ValidationError(e)
        return attrs
            


################################
# Upload Video Serializer 
################################

class UploadVideoSerializer(serializers.Serializer):
    name = serializers.CharField(max_length=199 )
    id = serializers.IntegerField()
    slug = serializers.CharField(max_length=1000)
    video = serializers.FileField( required=False )

    def validate(self, attrs):
        try:
            course = Course.objects.get(slug=attrs.get("slug"))
            module = Module.objects.get(id=attrs.get("id"))
            name =  attrs.get('name')
            video =  attrs.get('video')
            video = Video.objects.create(course=course, module=module, name=name, video=video)
        except Exception as e:
            print('Upload Videos failed', e)
            raise serializers.ValidationError(e)
        return attrs