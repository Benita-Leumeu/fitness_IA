from flask import Blueprint, jsonify, request
from app.models.goal import Goal
from app import db

goals_bp = Blueprint('goals', __name__)

@goals_bp.route('/goals', methods=['POST'])
def create_goal():
    data = request.get_json()
    new_goal = Goal(
        main_goal=data['mainGoal'],
        target_weight=data['targetWeight'],
        deadline=data['deadline'],
        preferred_activities=', '.join(data['preferredActivities'])
    )
    db.session.add(new_goal)
    db.session.commit()

    return jsonify({'message': 'Objectif créé avec succès', 'goal_id': new_goal.id})