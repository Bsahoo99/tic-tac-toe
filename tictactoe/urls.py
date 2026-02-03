from django.urls import path
from . import views

urlpatterns = [
    path('x/', views.x_view, name='x_view'),
    path('o/', views.o_view, name='o_view'),
    path('game/', views.game_api, name='game_api'),
]
