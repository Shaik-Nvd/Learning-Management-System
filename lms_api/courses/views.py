from django.shortcuts import render
from rest_framework import status, generics, mixins
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from account.permissions import IsAdmin, IsLearner, IsHost, IsClient, IsAdminOrHost, IsAdminOrClient
from account.renderers import UserRenderer
from account.serializers import LearnerSerializer
from courses.utils import send_request_to_admin
from courses.models import *
from courses.serializers import (
    CategorySerializer,
    SubCategorySerializer,
    ModuleSerializer,
    CourseSerializer,
    GetCourseWithProgressSerializer,
    CreateCourseSerializer,
    GetCourseSerializer,
    UpdateCourseSerializer,
    EnrollmentSerializer,
    RequestsSerializer,
    ApproveRequestSerializer,
    LearnerProgressSerializer,
    GetMyProgressSerializer,
    ResourcesSerializer,
    VideosSerializer,
    QuizSerializer,
    CreateQuizSerializer,
    CreateQuestionSerializer,
    QuestionsSerializer,
    ChoicesSerializer,
    ProjectListSerializer,
    AssignCourseSerializer,
    UploadResourcesSerializer,
    UploadModuleSerializer,
    UploadVideoSerializer,
    SubmitQuizSerializer,
    )

# Create your views here.

################################
# Create Category APIView
################################

class CreateCategoryView(mixins.ListModelMixin,
                  mixins.CreateModelMixin,
                  generics.GenericAPIView):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer
    permission_classes = [IsAuthenticated]

    def get(self, request, *args, **kwargs):
        return self.list(request, *args, **kwargs)

    def post(self, request, *args, **kwargs):
        return self.create(request, *args, **kwargs)
    

################################
# Create SubCategory APIView
################################

class CreateSubCategoryView(mixins.ListModelMixin,
                  mixins.CreateModelMixin,
                  generics.GenericAPIView):
    queryset = SubCategory.objects.all()
    serializer_class = SubCategorySerializer
    permission_classes = [IsAuthenticated]

    def get(self, request, *args, **kwargs):
        return self.list(request, *args, **kwargs)

    def post(self, request, *args, **kwargs):
        return self.create(request, *args, **kwargs)
    


################################
# Get all Modules of a course
################################

class ModuleDetailsView(APIView):
    renderer_classes = [UserRenderer]
    permission_classes = [IsAuthenticated]

    def get(self, request, slug=None, format=None):
        try:
            if slug is not None:
                course = Course.objects.get(slug=slug)
                # module = Module.objects.filter(course=pk)
                module = course.course_modules.all()
                serializer = ModuleSerializer(module, many=True)
                return Response(serializer.data, status=status.HTTP_200_OK)
        except Exception as e:
            print("Error3", e)
            return Response(e, status=status.HTTP_400_BAD_REQUEST)
    


################################
# Module Details, Update, Delete APIView
################################

class ModulesRetrieveView(mixins.RetrieveModelMixin,
                    mixins.UpdateModelMixin,
                    mixins.DestroyModelMixin,
                    generics.GenericAPIView):
    lookup_fields = ['pk']
    # lookup_field = "course"
    queryset = Module.objects.all()
    serializer_class = ModuleSerializer
    # parser_classes = [FileUploadParser]

    def get(self, request, *args, **kwargs):
        return self.retrieve(request, *args, **kwargs)

    def put(self, request, *args, **kwargs):
        return self.update(request, *args, **kwargs)

    def delete(self, request, *args, **kwargs):
        return self.destroy(request, *args, **kwargs)
    

################################
# Create Course APIView
################################

class CreateCourseView(APIView):
    renderer_classes = [UserRenderer]
    permission_classes = [IsAuthenticated]

    def post(self, request, format=None):
        # try:
        # print(request.user)
        serializer = CreateCourseSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        
       # serializer.save()
        return Response(serializer.data, status=status.HTTP_201_CREATED)
        # except Exception as e:
        #     return Response(
        #         {
        #             "errors": {
        #                 "non_field_errors": e
        #             }
        #         },
        #         status=status.HTTP_400_BAD_REQUEST,
        #     )

    def get(self, request, slug=None, format=None):
        if slug is None:
            try:
                courses = Course.objects.all()
                # print(courses)
                # print(courses.count())
                serializer = GetCourseSerializer(courses, many=True)
                return Response(serializer.data, status=status.HTTP_200_OK)
            except Exception as e:
                print("Error1", e)
                return Response({"errors": e}, status=status.HTTP_404_NOT_FOUND)
        elif slug is not None:
            try:
                courses = Course.objects.get(slug=slug) 
                # print ("Course", courses)
                serializer = GetCourseSerializer(courses)
                return Response(serializer.data, status=status.HTTP_200_OK)
            except Exception as e:
                print("Error2", e)
                return Response({"errors": e}, status=status.HTTP_404_NOT_FOUND)
            

    def put(self, request, slug=None, format=None):  
        if slug is not None:
            try:
                # print("PUT", request)
                courses = Course.objects.get(slug=slug)
                serializer = UpdateCourseSerializer(courses, data=request.data)
                serializer.is_valid(raise_exception=True)
                serializer.save()
                return Response(serializer.data, status=status.HTTP_200_OK)
            except Exception as e:
                print("Error2", e)
                return Response({"errors": e}, status=status.HTTP_404_NOT_FOUND)
        else:
            return Response(status=status.HTTP_400_BAD_REQUEST)
        
        
    def delete(self, request, pk=None, format=None):
        if pk is not None:
            try:
                # print("del", request)
                courses = Course.objects.filter(id=pk)
                courses.delete()
                # serializer = CourseSerializer(courses, many=True)
                
                return Response({"msg": "Selected Course Deleted"}, status=status.HTTP_200_OK)
            except Exception as e:
                print("Error2", e)
                return Response({"errors": e}, status=status.HTTP_404_NOT_FOUND)
        else:
            return Response(status=status.HTTP_400_BAD_REQUEST)
        

 

################################
# Assign Course APIView
################################

class AssignCourseView(APIView):
    renderer_classes = [UserRenderer]
    permission_classes = [IsAuthenticated]

    def post(self, request, format=None):
        serializer = AssignCourseSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        learner = Learner.objects.get(user = serializer.data.get("learner"))
        course = Course.objects.get(id = serializer.data.get("course"))
        enroll = Enrollment.objects.create(learner=learner, course=course)
        enroll.approved = True
        enroll.save()
        print("assignment", learner, course)
        return Response({"msg": "Course assigned Successfully"}, status=status.HTTP_201_CREATED)

################################
# Course Enrollment APIView
################################

class EnrollCourseView(APIView):
    renderer_classes = [UserRenderer]
    permission_classes = [IsAuthenticated]

    def get(self, request, pk=None, format=None):
        if pk is not None: # to get enrollment details
            user = User.objects.get(pk=pk)
            course = Course.objects.get(enroller_user = user)
            pass


        else: # to get the list of requested courses in admin panel
            try:
                enroll = Enrollment.objects.all().filter(approved=False)
                # print("enrollment", enroll)
                serializer = RequestsSerializer(enroll, many=True)
                return Response(serializer.data, status=status.HTTP_200_OK)
            except Exception as e:
                print("Error", e)
                return Response(e, status=status.HTTP_200_OK)

    def post(self, request, pk=None, format=None): # to create a enrollment
        try: 
            if pk is not None: 
                course = Course.objects.get(pk=pk)
                learner = Learner.objects.get(user=request.user)
                serializer = EnrollmentSerializer(data={'course': course.id, 'learner': learner.id}, context=request.user)
                serializer.is_valid(raise_exception=True)
                # print(serializer)
                if request.user.is_learner and request.user.account_activated:
                    print("Account")
                    enroll = Enrollment.objects.create(course=course, learner=learner)
                    print("Enrollment", enroll)
                    # send_request_to_admin(request, course.name, request.user)
                    return Response({"msg": "Course Enrollment request sent successfully"}, status=status.HTTP_200_OK)
                    # return Response(serializer.data, status=status.HTTP_200_OK)
                else:
                    return Response({"errors": "Account Not Verified or Does not belong to a learner.."}, status=status.HTTP_401_UNAUTHORIZED)
            else:
                return Response({"errors": "Invalid Request"}, status=status.HTTP_405_METHOD_NOT_ALLOWED)
        except Exception as e:
            print("EnrollError: ", e)
            return Response({"errors": e}, status=status.HTTP_400_BAD_REQUEST)


################################
# MyCourses APIView
################################

class MyCoursesView(APIView):
    renderer_classes = [UserRenderer]
    permission_classes = [IsAuthenticated]

    def get(self, request, format=None):
        # user = request.user
        learner = Learner.objects.get(user=request.user)
        # enroll = Enrollment.objects.filter(learner=learner).filter(approved=True)
        enroll = learner.learners_courses.filter(approved=True)
        # print("Getting", enroll[0]) 
        # course_data = []
        # for data in enroll:
        #     course = Course.objects.get(id=data.course_id)
        #     course_data.append(course)
        # progress = learner.learners_progress.all()
        progress = LearnerProgress.objects.filter(learner=learner)
        serializer = GetCourseWithProgressSerializer(progress, many=True)
        # serializer = CourseSerializer(course_data, many=True)
        
        return Response(serializer.data, status=status.HTTP_200_OK)

################################
# Approve Requests APIView
################################

class ApproveRequestsAPIView(APIView):
    renderer_classes = [UserRenderer]
    permission_classes = [IsAuthenticated]
     
    def post(self, request, format=None):
        try:
            serializer = ApproveRequestSerializer(data=request.data)
            serializer.is_valid(raise_exception=True)
            id = serializer.data.get('id')
            # print("id", id)
            enroll = Enrollment.objects.get(id=id)
            # print("enroll", enroll)
            enroll.approved = True
            enroll.save()
            return Response(serializer.data, status=status.HTTP_202_ACCEPTED)
        except Exception as e:
            print(e)
            return Response(e, status=status.HTTP_404_NOT_FOUND)
        


################################
# MyProgress APIView
################################

class MyProgressAPIView(APIView):
    renderer_classes = [UserRenderer]
    permission_classes = [IsAuthenticated]


    def get(self, request, slug=None, format=None):
        if slug is not None:
            course = Course.objects.get(slug=slug)
            progress = LearnerProgress.objects.get(learner = request.user.learner, course=course )
            serializer = GetMyProgressSerializer(progress)
            return Response(serializer.data, status=status.HTTP_200_OK)

        else:
            try:
                # learner = 
                progress, created = LearnerProgress.objects.get_or_create(learner = request.user.learner)
                # userProgress = LearnerProgressSerializer(user=user_id, course=course_id, last_video_watched=video_id)
                video = progress.last_video_watched
                return Response({"video": video}, status = status.HTTP_200_OK) 
            except Exception as e:
                return Response({"errors": e}, status=status.HTTP_404_NOT_FOUND)

    def post(self, request, format=None):
        print(request.data)
        # userProgress = UserProgress.objects.filter(user=user_id, course=course_id, last_video_watched=video_id)
        serializer = LearnerProgressSerializer(data=request.data, context=request.user)
        # serializer = UserPasswordResetSerializer(data=request.data, context={"user": request.user, "video_id": video_id})

        serializer.is_valid(raise_exception=True)
        return Response(serializer.data, status=status.HTTP_201_CREATED)
        


################################
# Get all Resourses of a Course APIView
################################

class ResourseDetailsView(APIView):
    renderer_classes = [UserRenderer]
    permission_classes = [IsAuthenticated]

    def get(self, request, slug=None, format=None):
        try:
            if slug is not None:
                course = Course.objects.get(slug=slug)
                # resourse = Resources.objects.filter(course=slug)
                resourse = course.course_resources.all()
                serializer = ResourcesSerializer(resourse, many=True)
                return Response(serializer.data, status=status.HTTP_200_OK)
        except Exception as e:
            print("Error3", e)
            return Response(e, status=status.HTTP_400_BAD_REQUEST)
    

################################
# Get Resources per Module APIView
################################

class GetResourcesPerModuleAPIView(APIView):
    renderer_classes = [UserRenderer]
    permission_classes = [IsAuthenticated]

    def get(self, request, slug=None, id=None, format=None):
        if slug is not None and id is not None:
            module = Module.objects.get(course=Course.objects.get(slug=slug), id=id)
            resource = module.modules_resources.all()
            serializer = ResourcesSerializer(resource, many=True)
            return Response(serializer.data, status=status.HTTP_200_OK)
        
################################
# Resourses Details, Update, Delete APIView
################################

class ResourseRetrieveView(mixins.RetrieveModelMixin,
                    mixins.UpdateModelMixin,
                    mixins.DestroyModelMixin,
                    generics.GenericAPIView):
    lookup_fields = ['pk']
    # lookup_field = "course"
    queryset = Resources.objects.all()
    serializer_class = ResourcesSerializer
    # parser_classes = [FileUploadParser]
    permission_classes = [IsAuthenticated]

    def get(self, request, *args, **kwargs):
        return self.retrieve(request, *args, **kwargs)

    def put(self, request, *args, **kwargs):
        return self.update(request, *args, **kwargs)

    def delete(self, request, *args, **kwargs):
        return self.destroy(request, *args, **kwargs)
    

################################
# Get all Videos of a Course APIView
################################

class GetVideosView(APIView):
    renderer_classes = [UserRenderer]
    permission_classes = [IsAuthenticated]

    # def get(self, request, course_id=None, module_id=None, format=None):
    #     try:
    #         if course_id is not None and module_id is not None:
    #             resourse = Video.objects.filter(course=course_id).filter(module=module_id)
    #             serializer = VideosSerializer(resourse, many=True)
    #             return Response(serializer.data, status=status.HTTP_200_OK)
    def get(self, request, slug=None, format=None):
        if slug is not None:
            course = Course.objects.get(slug=slug)
            # video = Video.objects.filter(course=pk)
            video = course.course_video.all() 
            serializer = VideosSerializer(video, many=True)
            return Response(serializer.data, status=status.HTTP_200_OK)
    


################################
# Get Videos per Module APIView
################################

class GetVideoPerModuleAPIView(APIView):
    renderer_classes = [UserRenderer]
    permission_classes = [IsAuthenticated]

    def get(self, request, slug=None, id=None, format=None):
        if slug is not None and id is not None:
            module = Module.objects.get(course=Course.objects.get(slug=slug), id=id)
            videos = module.module_videos.all()
            serializer = VideosSerializer(videos, many=True)
            return Response(serializer.data, status=status.HTTP_200_OK)



################################
# Videos Details, Update, Delete APIView
################################

class RetrieveVideosView(mixins.RetrieveModelMixin,
                    mixins.UpdateModelMixin,
                    mixins.DestroyModelMixin,
                    generics.GenericAPIView):
    lookup_fields = ['pk']
    # lookup_field = "course"
    queryset = Video.objects.all()
    serializer_class = VideosSerializer
    # parser_classes = [FileUploadParser]
    permission_classes = [IsAuthenticated]

    def get(self, request, *args, **kwargs):
        return self.retrieve(request, *args, **kwargs)

    def put(self, request, *args, **kwargs):
        return self.update(request, *args, **kwargs)

    def delete(self, request, *args, **kwargs):
        return self.destroy(request, *args, **kwargs)
    

################################
# Create, List Quiz APIView
################################

class CreateQuizView(APIView):
    renderer_classes = [UserRenderer]
    permission_classes = [IsAuthenticated]

    def post(self, request, format=None):
        
        serializer = CreateQuizSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        return Response({"msg": "Quiz created successfully"}, status=status.HTTP_201_CREATED)
    


################################
# Upload Module APIView
################################

class CreateModuleView(APIView):
    renderer_classes = [UserRenderer]
    permission_classes = [IsAuthenticated]

    def post(self, request, slug=None, format=None):
        if slug is not None:
            print("slug")
            serializer = UploadModuleSerializer(data=request.data, context={"slug": slug})
            serializer.is_valid(raise_exception=True)
            print(serializer.errors)
            return Response(serializer.data, status=status.HTTP_201_CREATED)
    


################################
# Upload Resourses APIView
################################

class CreateResourseView(APIView):
    renderer_classes = [UserRenderer]
    permission_classes = [IsAuthenticated]

    def post(self, request, format=None):
        serializer = UploadResourcesSerializer(data=request.data )
        serializer.is_valid(raise_exception=True)
        return Response(serializer.data, status=status.HTTP_201_CREATED)
         

################################
# Upload Videos APIView
################################

class UploadVideoView(APIView):
    renderer_classes = [UserRenderer]
    permission_classes = [IsAuthenticated]

    def post(self, request, format=None):
        serializer = UploadVideoSerializer(data=request.data )
        serializer.is_valid(raise_exception=True)
        return Response(serializer.data, status=status.HTTP_201_CREATED)
        



################################
# Get all Quiz of a Course APIView
################################

class GetCourseQuizView(APIView):
    renderer_classes = [UserRenderer]
    permission_classes = [IsAuthenticated]

    def get(self, request, slug=None, format=None):
        try:
            if slug is not None:
                course = Course.objects.get(slug=slug)
                quiz = course.courses_quiz.all()
                serializer = QuizSerializer(quiz, many=True)
                return Response(serializer.data, status=status.HTTP_200_OK)
        except Exception as e:
            print("QuizError", e)
            return Response(e, status=status.HTTP_400_BAD_REQUEST)
        
################################
# Get Quiz per Module APIView
################################

class GetQuizPerModuleAPIView(APIView):
    renderer_classes = [UserRenderer]
    permission_classes = [IsAuthenticated]

    def get(self, request, slug=None, id=None, format=None):
        if slug is not None and id is not None:
            module = Module.objects.get(course=Course.objects.get(slug=slug), id=id)
            quiz = module.modules_quiz.all()
            serializer = QuizSerializer(quiz, many=True)
            return Response(serializer.data, status=status.HTTP_200_OK)
    
    # def get(self, request, slug=None, format=None):
    #     try:
    #         if slug is not None:
    #             course = Course.objects.get(slug=slug)
    #             # module = Module.objects.filter(course=pk)
    #             module = course.course_modules.all()
    #             serializer = ModuleSerializer(module, many=True)
    #             return Response(serializer.data, status=status.HTTP_200_OK)
    #     except Exception as e:
    #         print("Error3", e)
    #         return Response(e, status=status.HTTP_400_BAD_REQUEST)

################################
# Resourses Details, Update, Delete APIView
################################

class QuizRetrieveView(mixins.RetrieveModelMixin,
                    mixins.UpdateModelMixin,
                    mixins.DestroyModelMixin,
                    generics.GenericAPIView):
    lookup_fields = ['pk']
    # lookup_field = "course"
    queryset = Quiz.objects.all()
    serializer_class = QuizSerializer
    # parser_classes = [FileUploadParser]
    permission_classes = [IsAuthenticated]

    def get(self, request, *args, **kwargs):
        return self.retrieve(request, *args, **kwargs)

    def put(self, request, *args, **kwargs):
        return self.update(request, *args, **kwargs)

    def delete(self, request, *args, **kwargs):
        return self.destroy(request, *args, **kwargs)


################################
# Create, List Quiz APIView
################################

class CreateQuestionView(APIView):
    renderer_classes = [UserRenderer]
    permission_classes = [IsAuthenticated]

    def post(self, request, pk=None, format=None):
        serializer = CreateQuestionSerializer(data=request.data, context=pk) 
        serializer.is_valid(raise_exception=True)
        return Response({"msg": "Created Question Successfully"}, status=status.HTTP_201_CREATED)
    


################################
# Get all Questions of a Quiz APIView
################################

class QuizDetailsView(APIView):
    renderer_classes = [UserRenderer]
    permission_classes = [IsAuthenticated]

    def get(self, request, pk=None, format=None):
        try:
            if pk is not None:
                questions = Question.objects.filter(quiz=Quiz.objects.get(id=pk))
                
                data = []
                for question in questions:
                    question_serializer = QuestionsSerializer(question)
                    choices = question.questions_choices.all()
                    choice_serializer = ChoicesSerializer(choices, many=True)
                    question_data = {
                        "questions":question_serializer.data,
                        "choices": choice_serializer.data
                        }
                    data.append(question_data)
                    
                return Response(data, status=status.HTTP_200_OK)
        except Exception as e:
            print("Error3", e)
            return Response(e, status=status.HTTP_400_BAD_REQUEST)    


################################
# Get all Questions of a Quiz APIView
################################

class SubmitQuizView(APIView):
    renderer_classes = [UserRenderer]
    permission_classes = [IsAuthenticated]

    # # try serializer 
    # def post(self, request, id=None, format=None):
    #     data1={'answers': [{'question_id': k, 'choice_ids': v} for k, v in request.data.items()]}
    #     print("asdfdata",data1)
    #     if id is not None:
    #         try:
    #             quiz = Quiz.objects.get(id=id)
    #         except Quiz.DoesNotExist:
    #             return Response({'errors': 'Invalid quiz ID'}, status=status.HTTP_400_BAD_REQUEST)
    #     serializer = SubmitQuizSerializer(data={'answers': [{'question_id': k, 'choice_ids': v} for k, v in request.data.items()]})
    #     serializer.is_valid(raise_exception=True)
    #     print (serializer)
    #     learner = request.user
        
    #     total_questions = len(request.data)
    #     for item in serializer.validated_data['answers']:
    #         for choice in item['choice']:
    #             answer = Answer.objects.create(
    #                 learner=learner,
    #                 question=item['question'],
    #                 choice=choice
    #             )
    #             print(answer)
    #             print(answer.is_correct)
    #     # Calculate the score as a percentage
    #     # correct_answers_count = 0
    #     # score = (correct_answers_count / total_questions) * 100
    #     # print("score", score)
    #     # # Save the quiz result
    #     # QuizResult.objects.create(
    #     #     learner=learner,
    #     #     quiz=quiz,
    #     #     score=score,
    #     #     correct_answers=correct_answers_count,
    #     #     total_questions=total_questions, 
    #     #     attempted=True

    #     # )
    #     return Response({"msg": "Quiz submission successfully done"}, status=status.HTTP_202_ACCEPTED)
    # fuck serializer 

    def post(self, request, id= None, format=None):
        # try: 
        # print("data received", id, request.data)
        # print("\n user", request.user)
        data = request.data
        learner = Learner.objects.get(user=request.user)
        if id is not None:
            try:
                quiz = Quiz.objects.get(id=id)
            except Quiz.DoesNotExist:
                return Response({'errors': 'Invalid quiz ID'}, status=status.HTTP_400_BAD_REQUEST)
        # print(data.items)
        correct_answers_count = 0
        total_questions = len(data)
        for question_id, choices in data.items():
            try:
                print(question_id, choices)
                question = Question.objects.get(id=question_id)
                # print("question", question)
                
            except Question.DoesNotExist:
                return Response({'errors': f'Question with id {question_id} does not exist.'}, status=status.HTTP_400_BAD_REQUEST)

            for choice_id in choices:
                try:
                    choice = Choice.objects.get(id=choice_id, question=question)
                    # print("choice", choice)
                    # print("choice", choice.is_correct)
                except Choice.DoesNotExist:
                    return Response({'errors': f'Choice with id {choice_id} for question {question_id} does not exist.'}, status=status.HTTP_400_BAD_REQUEST)

                # Check if the selected choice is correct
                if choice.is_correct:
                    correct_answers_count += 1

                # Create the Answer object
                answer = Answer.objects.create(
                    learner=learner,
                    question=question,
                    choice=choice
                )
                # answer.choice = choice
                # answer.save()

                
        # Calculate the score as a percentage
        score = (correct_answers_count / total_questions) * 100
        print("score", score)
        # Save the quiz result
        QuizResult.objects.create(
            learner=learner,
            quiz=quiz,
            score=score,
            correct_answers=correct_answers_count,
            total_questions=total_questions, 
            attempted=True

        )

        return Response({"msg": "Quiz submitted successfully", "score": score}, status=status.HTTP_202_ACCEPTED)

        # except Exception as e:
        #     print("Error", e)
        #     return Response({"error": e}, status=status.HTTP_400_BAD_REQUEST)


    
################################
# Resourses Details, Update, Delete APIView
################################

class QuestionRetrieveView(mixins.RetrieveModelMixin,
                    mixins.UpdateModelMixin,
                    mixins.DestroyModelMixin,
                    generics.GenericAPIView):
    lookup_fields = ['pk']
    # lookup_field = "course"
    queryset = Question.objects.all()
    serializer_class = QuestionsSerializer
    # parser_classes = [FileUploadParser]
    permission_classes = [IsAuthenticated]

    def get(self, request, *args, **kwargs):
        return self.retrieve(request, *args, **kwargs)

    def put(self, request, *args, **kwargs):
        return self.update(request, *args, **kwargs)

    def delete(self, request, *args, **kwargs):
        return self.destroy(request, *args, **kwargs)
    


################################
# Project List,  APIView
################################

class ProjectListView(mixins.ListModelMixin, 
                      mixins.CreateModelMixin, 
                    mixins.RetrieveModelMixin,
                    mixins.UpdateModelMixin,
                    mixins.DestroyModelMixin,
                    generics.GenericAPIView):
    # lookup_fields = ['pk']
    queryset = Project.objects.all()
    serializer_class = ProjectListSerializer
    # parser_classes = [FileUploadParser]

    def get(self, request, *args, **kwargs):
        return self.list(request, *args, **kwargs)
    

################################
# Project Create  APIView
################################
class CreateProjectView(APIView):
    renderer_classes = [UserRenderer]
    permission_classes = [IsAuthenticated]

    def post(self, request, format=None):
        serializer = ProjectListSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data, status=status.HTTP_201_CREATED)
 


# class LearnerProgressView(APIView):
#     renderer_classes = [UserRenderer]
#     permission_classes = [IsAuthenticated]

#     def get(self, request, format=None):
#         serializer = UserPasswordResetSerializer(data=request.data, context={"uid": uid, "token": token})

#     def post(self, request, format=None):
#         pass